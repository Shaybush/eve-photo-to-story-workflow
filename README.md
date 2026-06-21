# Turborepo Fullstack Template

## Use this template

```bash
pnpm dlx create-twosteps-app my-app
```

The CLI walks you through:

1. **Project name** (kebab-case, target directory)
2. **Apps to include** — multi-select from `next`, `react`, `express`, `storybook`
3. **npm scope** — rewrites every `@eve-voice-agent/*` workspace package to `@<scope>/*`
4. **Initialise git** — fresh history, first commit

Then it clones, prunes the apps you didn't pick (and their `package.json` scripts, `docker-compose` services, README rows), renames the workspace, runs `pnpm install`, and you're done.

### Non-interactive (CI / scripted)

```bash
pnpm dlx create-twosteps-app my-app \
  --apps express,react \
  --scope @my-app \
  --no-git \
  --yes
```

### Add another app later

Inside any scaffolded project:

```bash
pnpm gen          # interactive: pick app type, name; turbo wires up scripts + docker-compose
```

Backed by [Turborepo generators](https://turborepo.com/docs/guides/generating-code) — blueprints live in `turbo/generators/`.

## What you get

```
.
├── apps/
│   ├── react/          # React 19 + Vite SPA
├── packages/
│   ├── ui/                # Shared React component library
│   ├── shared/            # Shared utilities, hooks, store, context
│   ├── styles/            # Shared CSS & Tailwind config
│   ├── eslint-config/     # Shared ESLint configuration
│   └── typescript-config/ # Shared TypeScript configuration
├── turbo/generators/      # `turbo gen` blueprints for adding apps later
├── tools/
│   └── create-twosteps-app/  # The scaffolder CLI itself
└── turbo.json
```

| Layer      | Technology                               |
| ---------- | ---------------------------------------- |
| Frontend   | Next.js 16, React 19, Tailwind CSS, Vite |
| Backend    | Express 5                                |
| Components | Radix UI, Lucide Icons, Framer Motion    |
| Forms      | React Hook Form, Zod                     |
| State      | Redux Toolkit, React Query               |
| Tooling    | Turborepo, pnpm, TypeScript, ESLint      |
| Testing    | Storybook, Vitest                       |

---

## Develop on this template itself

The sections below are for contributing to **this repo** (not for users of generated projects).

### Prerequisites

- **Node.js** >= 18
- **pnpm** 10.24.0

### Install

```bash
pnpm install
```

### Run

```bash
pnpm dev                # all apps in parallel
pnpm dev:react          # React SPA (Vite)
```

### Build / lint / types / test

```bash
pnpm build              # all
pnpm build:react

pnpm lint
pnpm check-types
pnpm format
pnpm test
```
