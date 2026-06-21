// Shared by `tools/create-twosteps-app/src/prune.ts` (delete path) and
// `turbo/generators/config.ts` (add path) so the two stay in lockstep.

export type App = 'express' | 'next' | 'react' | 'storybook';

export const ALL_APPS: readonly App[] = ['express', 'next', 'react', 'storybook'];

// Most apps use their own name; `next` is the historical exception (alias `web`).
export const SCRIPT_ALIAS: Record<App, string> = {
	next: 'web',
	react: 'react',
	express: 'express',
	storybook: 'storybook',
};

export const SCRIPT_VERBS = ['dev', 'build', 'lint', 'format', 'check-types', 'test'] as const;
export type ScriptVerb = (typeof SCRIPT_VERBS)[number];

// When every script under a divider is removed, drop the divider too so
// orphaned section headers don't accumulate in the root package.json.
export const DIVIDER_KEYS: Record<string, readonly ScriptVerb[]> = {
	linters: ['lint', 'format'],
	'check-types-typescript': ['check-types'],
	testing: ['test'],
};

export const README_APP_TITLE: Record<App, string> = {
	next: 'Next.js',
	react: 'React',
	express: 'Express',
	storybook: 'Storybook',
};

export interface ServiceFragment {
	build: {
		context: string;
		dockerfile: string;
	};
	ports: string[];
	env_file?: string[];
	depends_on?: string[];
	restart?: string;
}

// `null` ⇒ the app has no Dockerfile in this template; the generator skips
// the compose mutation entirely. Default ports match each app's Dockerfile;
// the generator bumps the host port if a collision is detected.
export const DOCKER_SERVICES: Record<App, ServiceFragment | null> = {
	next: {
		build: {
			context: './apps/next',
			dockerfile: 'Dockerfile',
		},
		ports: ['3000:3000'],
		restart: 'unless-stopped',
	},
	express: null,
	react: null,
	storybook: null,
};

export function scriptKeysForApp(app: App): string[] {
	const alias = SCRIPT_ALIAS[app];
	const keys: string[] = SCRIPT_VERBS.map((verb) => `${verb}:${alias}`);
	if (app === 'next') keys.push('lint:web:fix');
	return keys;
}
