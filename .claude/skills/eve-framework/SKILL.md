---
name: eve-framework
description: Reference for building durable agents with eve — Vercel's filesystem-first TypeScript agent framework (built on the Workflow SDK). Use whenever working on eve agents: authoring or editing tools (agent/tools/*.ts, defineTool), instructions, skills, channels (Slack/Discord/GitHub/Twilio/Telegram/Teams/Linear/web/custom, defineChannel), connections (MCP/OpenAPI), sandbox, subagents, schedules, hooks, state, evals, the eve CLI, frontend integration (useEveAgent for Next/Nuxt/SvelteKit/Vue), the TypeScript client SDK, auth/route protection, or deployment — or any time code imports from `eve/*`, or the task names the eve/Eve framework. Routes to verbatim docs crawled from eve.dev so APIs aren't guessed.
---

# Eve Framework

## Overview

eve is Vercel's framework for building **durable agents as ordinary files** in a TypeScript project. It is **filesystem-first**: a file's location determines its function and its path usually gives it a name (`agent/tools/get_weather.ts` → a tool named `get_weather`). eve discovers that structure and turns it into an agent that runs locally, serves HTTP, integrates with platforms, and survives across many turns via the open-source Workflow SDK.

eve is **new and in beta** — do NOT answer eve API questions from general knowledge. The `references/` files in this skill are the full eve.dev docs crawled verbatim; treat them as authoritative and load the relevant one before writing eve code. If behavior disagrees with the docs, check the installed `eve` version under `node_modules/eve`.

## Core mental model

Read `references/core-concepts.md` for the full version. The non-obvious essentials:

- **Project shape:** an `agent/` dir holds `agent.ts` (model + runtime config), `instructions.md`, and folders `tools/`, `skills/`, `channels/` — plus `connections/`, `schedules/`, etc. as needed. Start with just `instructions.md` + `agent.ts`.
- **Where code runs:** authored **tools run in your app runtime** with full `process.env` access — NOT in the sandbox. The **sandbox** is the isolated bash/file environment the model drives. Keep that boundary straight (`references/connections-sandbox-schedules.md`, `references/core-concepts.md` security model).
- **Durability:** completed steps replay from recorded results; a step interrupted mid-execution **re-runs**. Make non-idempotent side effects (charges, emails) idempotent, or gate them with approval (`needsApproval`).
- **Import surface (authoritative list in `references/typescript-api.md`):** `defineTool` from `eve/tools`; approval helpers `always`/`once`/`never` from `eve/tools/approval`; `defineInstructions`, `defineSkill`; channel factories `eveChannel`/`slackChannel`/`discordChannel`/`githubChannel`/… and `defineChannel` for custom; `defineDynamic`, `defineHook`, `defineSchedule`, `defineState`, `defineRemoteAgent`; connections via `defineMcpClientConnection`/`defineOpenAPIConnection`; frontend `useEveAgent`.

## Reference routing

Do NOT read every reference. Match the task to ONE or two files and load only those (each is verbatim eve docs):

| Working on… | Load |
|---|---|
| Mental model: project layout, `agent.ts` config, durability/execution, sessions·runs·streaming, context control, security model, default harness | `references/core-concepts.md` |
| Install, scaffold a project, CLI commands & flags, dev TUI | `references/getting-started.md` |
| Tools (`defineTool`, input/output schema, `toModelOutput`), human-in-the-loop approval, instructions, skills | `references/tools-instructions-skills.md` |
| Connections (MCP / OpenAPI + credential brokering), sandbox, subagents, schedules (cron) | `references/connections-sandbox-schedules.md` |
| Remote agents, dynamic workflows (map-reduce), dynamic capabilities (`defineDynamic`), hooks, state, session context | `references/advanced-orchestration.md` |
| Channels — overview + built-in HTTP API (`eve`), Slack, Discord, GitHub | `references/channels-builtin.md` |
| Channels — Twilio (SMS/WhatsApp), Telegram, Microsoft Teams, Linear, and custom channels (`defineChannel`, HTTP/WS routes, continuation tokens, file uploads) | `references/channels-messaging.md` |
| Frontend integration — `useEveAgent` for Next.js, Nuxt, SvelteKit, Vue | `references/frontend.md` |
| TypeScript client SDK (sessions, messages, streaming, continuations, output schema) + auth & route protection (OAuth/OIDC) | `references/client-sdk.md` |
| Deployment (Vercel / self-host), `instrumentation.ts` (telemetry/logging), responsible use | `references/deployment-ops.md` |
| Evals — cases, assertions, judge, reporters, running, targets | `references/evals.md` |
| Full end-to-end worked example (build → run → warehouse → guardrails → ship) | `references/tutorial.md` |
| Exact signatures — every `define*`/`use*` helper, `ctx` members, exported types | `references/typescript-api.md` |

## How to use

1. Identify which capability the task touches and load the matching reference file(s) above. When unsure which file holds a symbol, grep first: `grep -rl "defineChannel" references/`.
2. Copy API shapes from the reference verbatim — imports, `define*` signatures, Zod schemas, config keys. Do not invent or "modernize" them.
3. For an exact signature or a symbol's import path, `references/typescript-api.md` is the index; the topic file has the worked usage.
4. Mirror the filesystem-first convention: put each capability in its conventional path under `agent/` so eve discovers it.
