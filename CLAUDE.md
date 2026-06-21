# eve-voice-agent

Turborepo fullstack **template + scaffolder**. Workspace scope `@eve-voice-agent/*` (pnpm 10.24.0, node >=18). Users scaffold projects from it via `create-twosteps-app`; `pnpm gen` adds apps later via `turbo gen`.

## Context Loading

Do NOT read `docs-claude/` files upfront. Load only what the task needs:

| Task type | Load these files |
|---|---|
| eve agents: tools, channels, skills, connections, sandbox, evals, deploy (any `eve/*` import) | `eve-framework` skill (auto-triggers; routes to verbatim eve docs in `.claude/skills/eve-framework/references/`) |
| React SPA: components, pages, Vite config | `apps/react/README.md` |
| Shared UI styling / theme tokens (`packages/ui`) | `docs-claude/plans/dynamic-ui-theming.plan.md` |
| Scaffolder CLI / template generation / `turbo gen` | `docs-claude/plans/template-scaffolder.plan.md` |

Per-app `README.md` files are NOT auto-loaded — load them via the table above.

## Repo map

```
apps/
  react/      React 19 + Vite SPA
packages/
  ui/             Shared React component library
  shared/         Utils, hooks, store, context
  styles/         Shared CSS + Tailwind config
  app-metadata/   Workspace metadata (root devDep)
  eslint-config/  Shared ESLint
  typescript-config/  Shared tsconfig
turbo/generators/   `turbo gen` blueprints for adding apps
docs-claude/        On-demand context (routed above) + plans
```

## Commands

```bash
pnpm dev            # all apps   |  pnpm dev:react
pnpm build          # all        |  pnpm build:react
pnpm lint           # pnpm check-types | pnpm format | pnpm test
pnpm gen            # turbo gen — add an app
```

## Conventions

- Plans → `docs-claude/plans/{NAME}.plan.md` (via `/phase-plan`).
- Agent routing, devops, render.yaml, code-style: see global `~/.claude/CLAUDE.md` — not repeated here.
