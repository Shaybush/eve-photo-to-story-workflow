// `copyApp` reads the live `apps/<sourceApp>/` directory at gen time so
// generated apps inherit improvements made to the canonical apps without
// any blueprint duplication under this folder.

import { existsSync, promises as fs, readFileSync } from 'node:fs';
import path from 'node:path';
import type { PlopTypes } from '@turbo/gen';
import { isMap, parseDocument } from 'yaml';
import {
	ALL_APPS,
	DIVIDER_KEYS,
	DOCKER_SERVICES,
	SCRIPT_ALIAS,
	SCRIPT_VERBS,
	scriptKeysForApp,
	type App,
	type ServiceFragment,
} from '@eve-voice-agent/app-metadata';

interface BaseAnswers {
	appName: string;
	scope: string;
	turbo: { paths: { root: string } };
}

interface CopyData extends BaseAnswers {
	sourceApp: App;
}

const SKIP_DIRS = new Set([
	'node_modules',
	'.git',
	'dist',
	'.next',
	'.turbo',
	'.venv',
	'__pycache__',
	'build',
	'storybook-static',
]);

async function copyDirRecursive(src: string, dest: string): Promise<void> {
	const entries = await fs.readdir(src, { withFileTypes: true });
	await fs.mkdir(dest, { recursive: true });
	for (const entry of entries) {
		const srcPath = path.join(src, entry.name);
		const destPath = path.join(dest, entry.name);
		if (entry.isDirectory()) {
			if (SKIP_DIRS.has(entry.name)) continue;
			await copyDirRecursive(srcPath, destPath);
		} else if (entry.isFile()) {
			await fs.copyFile(srcPath, destPath);
		}
	}
}

function readScopeFromRoot(root: string): string {
	try {
		const pkgPath = path.join(root, 'package.json');
		const pkg = JSON.parse(readFileSync(pkgPath, 'utf8')) as { name?: string };
		const name = pkg.name ?? '';
		if (name.startsWith('@') && name.includes('/')) {
			return name.split('/')[0] as string;
		}
	} catch {
		// fall through to default scope
	}
	return '@app';
}

async function rewritePackageJsonName(pkgPath: string, scope: string, appName: string): Promise<void> {
	const raw = await fs.readFile(pkgPath, 'utf8');
	const pkg = JSON.parse(raw) as { name?: string };
	pkg.name = `${scope}/${appName}`;
	await fs.writeFile(pkgPath, JSON.stringify(pkg, null, '\t') + '\n', 'utf8');
}

function buildScriptValue(
	rootPkg: { scripts?: Record<string, string> },
	verb: string,
	sourceApp: App,
	newAlias: string,
): string | undefined {
	const sourceAlias = SCRIPT_ALIAS[sourceApp];
	const sourceVal = rootPkg.scripts?.[`${verb}:${sourceAlias}`];
	if (!sourceVal) return undefined;
	// Two distinct token classes appear in script values:
	//   1. `@<scope>/<sourceAlias>` — the workspace filter (turbo --filter)
	//   2. `apps/<sourceApp>/...`   — the file-system path (prettier glob)
	// `<sourceAlias>` and `<sourceApp>` are the same string for every app
	// except `next` (alias `web`); the trailing-char anchors prevent
	// double-substitution like `apps/react-admin-admin`.
	let result = sourceVal;
	result = result.replaceAll(`/${sourceAlias}"`, `/${newAlias}"`);
	result = result.replaceAll(`/${sourceAlias} `, `/${newAlias} `);
	result = result.replaceAll(`apps/${sourceApp}/`, `apps/${newAlias}/`);
	// Catches `cd apps/web && ...`-style scripts the trailing-`/` misses.
	result = result.replaceAll(`apps/${sourceApp} `, `apps/${newAlias} `);
	return result;
}

async function appendRootScripts(
	root: string,
	sourceApp: App,
	newAlias: string,
): Promise<void> {
	const pkgPath = path.join(root, 'package.json');
	const raw = await fs.readFile(pkgPath, 'utf8');
	const pkg = JSON.parse(raw) as { scripts?: Record<string, string> };
	const scripts = pkg.scripts ?? {};

	const newKeys = scriptKeysForApp(sourceApp).map((key) => key.replace(`:${SCRIPT_ALIAS[sourceApp]}`, `:${newAlias}`));

	const verbToDivider = new Map<string, string>();
	for (const [dividerKey, verbs] of Object.entries(DIVIDER_KEYS)) {
		for (const verb of verbs) verbToDivider.set(verb, dividerKey);
	}

	const ordered: Array<[string, string]> = Object.entries(scripts);

	for (const verb of SCRIPT_VERBS) {
		const newKey = `${verb}:${newAlias}`;
		if (!newKeys.includes(newKey)) continue;
		if (scripts[newKey]) continue;
		const value = buildScriptValue(pkg, verb, sourceApp, newAlias);
		if (!value) continue;
		ordered.push([newKey, value]);
	}

	if (sourceApp === 'next') {
		const newFixKey = `lint:${newAlias}:fix`;
		if (!scripts[newFixKey]) {
			const sourceFix = pkg.scripts?.['lint:web:fix'];
			if (sourceFix) {
				const value = sourceFix.replaceAll(`/web `, `/${newAlias} `);
				ordered.push([newFixKey, value]);
			}
		}
	}

	// Re-insert any missing divider rows so newly-appended sections are
	// preceded by their header.
	const finalEntries: Array<[string, string]> = [];
	const presentDividers = new Set(Object.keys(DIVIDER_KEYS).filter((k) => scripts[k]));
	for (const [key, value] of ordered) {
		const verb = key.split(':')[0] as string;
		const owningDivider = verbToDivider.get(verb);
		if (owningDivider && !presentDividers.has(owningDivider)) {
			const dividerLabel = owningDivider.toUpperCase().replace(/-/g, ' ');
			finalEntries.push([owningDivider, `######################## ${dividerLabel} ########################`]);
			presentDividers.add(owningDivider);
		}
		finalEntries.push([key, value]);
	}

	const merged: Record<string, string> = {};
	for (const [key, value] of finalEntries) merged[key] = value;
	pkg.scripts = merged;

	await fs.writeFile(pkgPath, JSON.stringify(pkg, null, '\t') + '\n', 'utf8');
}

async function findFreePort(composeRaw: string, base: number): Promise<number> {
	const used = new Set<number>();
	const portLines = composeRaw.matchAll(/-\s+["']?(\d+):\d+["']?/g);
	for (const m of portLines) {
		const p = m[1];
		if (p) used.add(Number(p));
	}
	let candidate = base;
	while (used.has(candidate)) candidate += 1;
	return candidate;
}

async function appendComposeService(root: string, sourceApp: App, newAppName: string): Promise<void> {
	const fragment = DOCKER_SERVICES[sourceApp];
	if (!fragment) return;

	const composePath = path.join(root, 'docker-compose.yml');
	let raw: string;
	if (existsSync(composePath)) {
		raw = await fs.readFile(composePath, 'utf8');
	} else {
		raw = 'services: {}\n';
	}

	const containerPort = fragment.ports[0]?.split(':')[1];
	if (!containerPort) return;
	const basePort = Number(fragment.ports[0]?.split(':')[0]);
	const hostPort = await findFreePort(raw, basePort);

	const servicePayload: ServiceFragment = {
		build: {
			context: `./apps/${newAppName}`,
			dockerfile: fragment.build.dockerfile,
		},
		ports: [`${hostPort}:${containerPort}`],
		...(fragment.env_file && { env_file: fragment.env_file.map((p) => p.replace(`apps/${sourceApp}`, `apps/${newAppName}`)) }),
		...(fragment.depends_on && { depends_on: fragment.depends_on }),
		...(fragment.restart && { restart: fragment.restart }),
	};

	const doc = parseDocument(raw);
	const services = doc.get('services');
	if (!isMap(services)) {
		doc.set('services', { [newAppName]: servicePayload });
	} else {
		services.set(newAppName, servicePayload);
	}

	await fs.writeFile(composePath, doc.toString(), 'utf8');
}

const KEBAB_CASE = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const SCOPE_PATTERN = /^@[a-z0-9][a-z0-9-]*$/;

export default function generator(plop: PlopTypes.NodePlopAPI): void {
	plop.setActionType('copyApp', async (answers, config) => {
		const data = { ...answers, ...(config as { data?: Partial<CopyData> }).data } as CopyData;
		const root = data.turbo.paths.root;
		const srcDir = path.join(root, 'apps', data.sourceApp);
		const destDir = path.join(root, 'apps', data.appName);

		if (existsSync(destDir)) {
			throw new Error(`apps/${data.appName} already exists — pick a different name or delete it first`);
		}
		if (!existsSync(srcDir)) {
			throw new Error(`source app apps/${data.sourceApp} not found in this repo`);
		}

		await copyDirRecursive(srcDir, destDir);

		const pkgPath = path.join(destDir, 'package.json');
		if (existsSync(pkgPath)) {
			await rewritePackageJsonName(pkgPath, data.scope, data.appName);
		}
		return `copied apps/${data.sourceApp} → apps/${data.appName}`;
	});

	plop.setActionType('addRootScripts', async (answers, config) => {
		const data = { ...answers, ...(config as { data?: Partial<CopyData> }).data } as CopyData;
		await appendRootScripts(data.turbo.paths.root, data.sourceApp, data.appName);
		return `added root package.json scripts for ${data.appName}`;
	});

	plop.setActionType('addComposeService', async (answers, config) => {
		const data = { ...answers, ...(config as { data?: Partial<CopyData> }).data } as CopyData;
		if (DOCKER_SERVICES[data.sourceApp] === null) {
			return `${data.sourceApp} has no Dockerfile — skipped docker-compose`;
		}
		await appendComposeService(data.turbo.paths.root, data.sourceApp, data.appName);
		return `added docker-compose service for ${data.appName}`;
	});

	for (const sourceApp of ALL_APPS) {
		plop.setGenerator(sourceApp, {
			description: `Add a new ${sourceApp} app to this monorepo`,
			prompts: [
				{
					type: 'input',
					name: 'appName',
					message: `New ${sourceApp} app name (kebab-case)`,
					validate: (value: string) => {
						const trimmed = (value ?? '').trim();
						if (!trimmed) return 'app name is required';
						if (!KEBAB_CASE.test(trimmed)) return 'must be kebab-case (lowercase, numbers, dashes)';
						if (ALL_APPS.includes(trimmed as App)) {
							return `'${trimmed}' clashes with the canonical app name — pick a more specific name (e.g. ${sourceApp}-admin)`;
						}
						return true;
					},
				},
				{
					type: 'input',
					name: 'scope',
					message: 'npm scope (e.g. @my-app)',
					default: () => readScopeFromRoot(process.cwd()),
					validate: (value: string) => {
						const trimmed = (value ?? '').trim();
						if (!trimmed) return 'scope is required';
						if (!SCOPE_PATTERN.test(trimmed)) return 'must start with @ and be kebab-case';
						return true;
					},
				},
			],
			actions: [
				{ type: 'copyApp', data: { sourceApp } },
				{ type: 'addRootScripts', data: { sourceApp } },
				{ type: 'addComposeService', data: { sourceApp } },
			],
		});
	}
}
