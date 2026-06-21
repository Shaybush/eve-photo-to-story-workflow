# Photo-to-Story Generator — Multi-Agent Demo on eve

A photo-to-story flow that turns a child's photo into a single illustrated story, built on **eve** (Vercel's filesystem-first TypeScript agent framework). The real purpose is to exercise four framework capabilities: **shared multimodal state across agents, parallel fan-out, a writer↔editor feedback loop, and external tool calls** (Claude vision, Gemini image-gen, ElevenLabs TTS).

## Locked decisions (from sanity loop)

| Decision | Choice |
| --- | --- |
| Stack / framework under test | **eve** (Vercel TS). New eve app in the monorepo. |
| v1 output artifact | **One illustrated story** — single scene image + prose on one page. |
| AI providers | **Real end-to-end.** Claude (vision + text), Gemini (image). ElevenLabs (TTS) lands only when the audio expansion is built. |
| Bilingual Hebrew/English + RTL | **Deferred** to a later phase. English-only v1 — but `locale` is a first-class state field from day one so the later phase is a fill-in, not a refactor. |

## Key architectural findings (from eve docs)

These shaped the design and are non-obvious — read before changing the approach.

1. **eve subagents do NOT share `defineState`** (`references/advanced-orchestration.md`, State section). Each subagent gets fresh state; nothing crosses the parent/child boundary. The demo's headline goal is *shared multimodal state across agents*. So the faithful **and** minimal design is **one root agent where each agent-job is a `defineTool`**, all reading/writing a single `defineState` "blackboard". Subagents are intentionally NOT used in v1; noted as a stretch alternative below.
2. **Tools run in the app runtime with full `process.env`** (security model). All external provider calls (Anthropic/Gemini/ElevenLabs keys) live inside tool `execute` — the model never sees a key. This is exactly where the external tool calls belong.
3. **eve sessions are durable; history is recorded.** Raw photo bytes placed in a message or in durable state would be **retained**. The privacy requirement ("don't retain the uploaded image") is therefore an architecture constraint, not a cleanup step: **raw image bytes must stay out of durable session state — only the scene description persists.** See Phase 2.
4. **Parallel fan-out** = the model issuing parallel tool calls in one step (writer ‖ illustrator). Optional explicit coordination via the experimental `Workflow` tool (`agent/tools/workflow.ts`), but parallel tool calls cover v1.
5. **Feedback loop** = guardian tool returns a verdict into state; root instructions tell the agent to re-run the writer on a failed verdict, **capped at 2 revisions** to avoid an infinite loop.

## Agent graph

```
[React SPA: photo + optional personalization form (name/age/lesson/animal)]
        │  upload — raw bytes transient, NOT persisted
        ▼
   perceive_scene ──────► state.sceneDescription      (Claude vision; scene+mood only, never identity; bytes dropped after)
        │
        ▼
   story_architect ─────► state.premise, state.beats  (Claude)
        │
        ├───────────────────────────┐   ◄── parallel fan-out
        ▼                           ▼
   write_story                 illustrate
   ──► state.prose             ──► state.imageUrl       (Gemini image, default style)
   (Claude)                    
        └─────────────┬─────────────┘
                      ▼
              guardian_review ──► state.guardian { ok, issues[] }   (Claude; age-appropriateness, tone, name/detail consistency, scene-not-identity)
                      │
              ok? ──no──► re-run write_story (revision++, cap 2)     ◄── writer↔editor loop
                      │yes
                      ▼
                 assemble ──► result { title, prose, imageUrl }
                      │
                      ▼
        [React SPA renders the one illustrated story page]
```

## Shared state shape (the blackboard)

`defineState` from `eve/context`, declared once in `agent/lib/story-state.ts`, imported by every tool. Note what is deliberately absent: the raw uploaded photo.

```ts
interface StoryState {
  locale: 'en';                 // 'he' added in the bilingual phase
  personalization: { name?: string; age?: number; lesson?: string; favoriteAnimal?: string };
  style: string;                // illustrator style; default 'soft watercolor storybook'
  sceneDescription?: string;    // perceive_scene — scene + mood, NOT identity/biometric
  premise?: string;             // story_architect
  beats?: string[];             // story_architect
  prose?: string;               // write_story
  imageUrl?: string;            // illustrate — the GENERATED image (safe to return/keep)
  guardian?: { ok: boolean; issues: string[] };
  revision: number;             // feedback-loop counter; hard cap 2
}
// Raw photo bytes are NEVER stored here. They pass transiently into perceive_scene only.
```

---

## Phase 1: Foundations & scaffold

**Assigned to**: devops-engineer (scaffold, workspace wiring, env/keys) + llm-coding-agent (`agent.ts`, `instructions.md`, state)
**Date Started**: 2026-06-21
**Status**: [ ] Not Started | [ ] In Progress | [x] Completed

**Load**: `references/getting-started.md`, `references/core-concepts.md` (via the `eve-framework` skill).

- [x] Scaffold a new eve app at `apps/agent` (`eve init`); confirm it is picked up by the pnpm/turbo workspace (`apps/*` glob).
- [x] `agent/agent.ts`: set model to Claude via `@ai-sdk/anthropic` — `anthropic('claude-opus-4.8')` (or gateway id `'anthropic/claude-opus-4.8'`). Install `@ai-sdk/anthropic`.
- [x] `agent/instructions.md`: orchestrator contract — sequence (perceive → architect → write ‖ illustrate → guardian → assemble), English-only, **scene-not-identity** rule, revision cap, privacy (never persist the photo).
- [x] `agent/lib/story-state.ts`: `defineState('photo-to-story.story', …)` with the `StoryState` shape above (`revision: 0`, default `style`, `locale: 'en'`).
- [x] Env keys (devops sets, never commit): `ANTHROPIC_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY` (Gemini). `ELEVENLABS_API_KEY` deferred to the audio phase.
- [x] **ToS check (blocking for any non-local use)**: confirm Anthropic, Google/Gemini permit processing images of children; record the finding in this file's Phase 1 report. If either disallows it, surface before proceeding.
- [x] `eve dev` runs; `GET /eve/v1/info` lists the agent.

#### Phase 1 Completion Report

| Question | Response |
| --- | --- |
| What was implemented? | New eve app at `apps/agent`: `agent/agent.ts` (model `anthropic('claude-opus-4.8')`), `agent/instructions.md` (orchestrator contract), `agent/lib/story-state.ts` (`defineState('photo-to-story.story', …)` with the full `StoryState` blackboard). Deps installed; `.env.example` documents keys; root `.gitignore` updated for eve artifacts + to track `.env.example`. Verified `eve info` (0 errors / 0 warnings, model + instructions discovered) and `GET /eve/v1/info` → HTTP 200 listing the agent (`name: agent`, `model: anthropic/claude-opus-4.8`, 1M ctx, framework eve channel). |
| Were there any deviations from the plan? | Yes. Used eve's **manual install** path, not `eve init`. `eve init` is interactive (holds the terminal, starts a dev server, runs its own `git init`, uses npm) — all of which clash with this pnpm/turbo monorepo. The manual path mirrors the existing apps and is deterministic. Also: no `agent/channels/eve.ts` authored — eve's built-in HTTP channel already serves `/eve/v1/*` (Phase 6 can author it for explicit prod auth). |
| Issues/blockers encountered? | (1) `ai` first resolved to 6.x, but eve 0.12.0 peers the exact `ai@7.0.0-beta.178`. (2) The default eve port :3000 is occupied by a foreign Next.js process (PID 67755, not part of this monorepo). (3) The `.env*` ignore rule also hid `.env.example`. None blocking. |
| How were issues resolved? | (1) Re-installed the exact `ai@7.0.0-beta.178` (peer warning cleared). (2) Verified the agent on `--port 3100` (HTTP 200); documented the collision — use `--port`/`PORT` for dev until :3000 is freed. (3) Added `!.env.example` negation to `.gitignore`. |
| Any technical debt introduced? | Minor. eve dev port must be passed explicitly until :3000 is freed or a fixed dev port is chosen (revisit in Phase 5/6). No `agent/channels/eve.ts` yet (deferred to Phase 6 auth hardening). |
| Recommendations for next phase? | Phase 2 (perception + image intake): use AI SDK **v7 beta** APIs (`ai@7.0.0-beta.178`), not v6. Preserve the privacy invariant — raw photo bytes never enter `defineState` or session history; only `sceneDescription` persists. `GOOGLE_GENERATIVE_AI_API_KEY` is already documented for the Phase 3 illustrate tool. Pick a non-3000 dev port. |

**Completed by**: devops-engineer (scaffold, workspace wiring, deps, env, ToS check) + llm-coding-agent (`agent.ts`, `instructions.md`, `story-state.ts`); coordinated & verified by main (Claude Opus 4.8).
**Date Completed**: 2026-06-21

#### Notes for Future Phases

- **New dependencies**: `eve@0.12.0`, `@ai-sdk/anthropic@3.0.85`, `ai@7.0.0-beta.178` (eve pins this exact beta — downstream code must target v7 APIs), `zod@4.4.3`, `@types/node` (dev).
- **Config changes**: env `ANTHROPIC_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY` (documented in `apps/agent/.env.example`, never committed). eve dev port: avoid :3000 (occupied) — pass `--port` (verified on 3100).
- **API changes**: new eve app `apps/agent` exposing `/eve/v1/session` (+ `/stream`, `/info`) via eve's built-in HTTP channel (no authored channel file yet).
- **ToS finding (cleared)**: Anthropic AUP + Google Gemini Prohibited-Use Policy only bar CSAM/exploitation; a parent's benign photo of their own child for storybook generation is permitted. The scene-not-identity design further shrinks the policy surface. Not a blocker.
- **Decisions for later**: `locale` and `style` already in state so bilingual + style-selection phases are fill-ins.

---

## Phase 2: Perception + image intake

**Assigned to**: llm-coding-agent (vision tool) + frontend-engineer (upload transport, React side)
**Date Started**:
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**Load**: `references/channels-messaging.md` (file uploads / custom channels), `references/tools-instructions-skills.md`.

- [ ] Decide image transport and **keep raw bytes out of durable state** (see finding #3). Pick the simpler that works: (a) multimodal image part on the inbound message consumed only by `perceive_scene`, or (b) a custom upload channel that hands the tool a transient reference. Document the choice.
- [ ] `agent/tools/perceive_scene.ts`: `defineTool`, Claude vision → structured output (zod) = `{ sceneDescription }`. Prompt produces **scene + mood, never identity/biometric** ("young child, red shirt, stuffed dinosaur, big grin, backyard").
- [ ] Write `sceneDescription` into the blackboard; ensure the raw bytes are dropped after the call (no disk write, not echoed into history).
- [ ] React (`apps/react`): file input + client-side encode; send to the agent. Do not display or store the original beyond the in-flight request.
- [ ] Manual check: a real photo yields a scene description; confirm no raw image appears in `/eve/v1/session/<id>/stream` history or in state.

#### Phase 2 Completion Report

| Question | Response |
| --- | --- |
| What was implemented? | |
| Were there any deviations from the plan? | |
| Issues/blockers encountered? | |
| How were issues resolved? | |
| Any technical debt introduced? | |
| Recommendations for next phase? | |

**Completed by**:
**Date Completed**:

#### Notes for Future Phases

- **API changes**: intake transport (message image-part vs custom channel) — record which, downstream phases depend on it.
- **Privacy invariant established**: raw photo never enters durable state. Later phases must preserve this.

---

## Phase 3: Story architect + parallel writer/illustrator fan-out

**Assigned to**: llm-coding-agent
**Date Started**:
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**Load**: `references/tools-instructions-skills.md`; `references/advanced-orchestration.md` (Dynamic Workflows, for the optional explicit fan-out).

- [ ] `agent/tools/story_architect.ts`: scene + personalization → `{ premise, beats[] }` (Claude). Weave in name/age/lesson/favorite-animal when present.
- [ ] `agent/tools/write_story.ts`: beats + voice/age level → `prose` (Claude). Reads `revision` and `guardian.issues` to revise on a re-run.
- [ ] `agent/tools/illustrate.ts`: scene + beats + `style` → generated image via Gemini image model (`@ai-sdk/google`; the "nano-banana" Gemini image path). Returns `imageUrl`/data ref into state. Single default style for v1.
- [ ] Wire fan-out: instructions tell the agent to call `write_story` and `illustrate` **in parallel** after the architect. (Optional: enable the experimental `Workflow` tool for explicit programmatic fan-out — not required for v1.)
- [ ] Manual check: architect produces beats; writer + illustrator both populate state from one turn.

#### Phase 3 Completion Report

| Question | Response |
| --- | --- |
| What was implemented? | |
| Were there any deviations from the plan? | |
| Issues/blockers encountered? | |
| How were issues resolved? | |
| Any technical debt introduced? | |
| Recommendations for next phase? | |

**Completed by**:
**Date Completed**:

#### Notes for Future Phases

- **New dependencies**: `@ai-sdk/google`.
- **Extension points**: `style` is a parameter already → style-selection expansion is a UI + param pass-through. Multi-page / coloring-book reuse `illustrate` with a different prompt/return.

---

## Phase 4: Guardian / editor feedback loop

**Assigned to**: llm-coding-agent
**Date Started**:
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**Load**: `references/tools-instructions-skills.md`; `references/advanced-orchestration.md` (Hooks, optional).

- [ ] `agent/tools/guardian_review.ts`: reviews prose + scene for age-appropriateness, tone, name/detail consistency, and scene-not-identity compliance. Returns `{ ok, issues[] }` into state.
- [ ] Loop: on `ok: false`, root instructions re-run `write_story` (and architect if needed) with `issues`, incrementing `revision`. **Hard cap at 2 revisions** — then accept best effort and continue. (`// ponytail: cap 2; raise only if quality demands it`.)
- [ ] Manual check: feed deliberately off-tone content → guardian flags it → writer revises → second pass passes; confirm the loop terminates at the cap.

#### Phase 4 Completion Report

| Question | Response |
| --- | --- |
| What was implemented? | |
| Were there any deviations from the plan? | |
| Issues/blockers encountered? | |
| How were issues resolved? | |
| Any technical debt introduced? | |
| Recommendations for next phase? | |

**Completed by**:
**Date Completed**:

#### Notes for Future Phases

- **Behavior**: revision cap is the only loop guard; surfaces in evals (Phase 6).

---

## Phase 5: Assemble + React frontend (the deliverable)

**Assigned to**: frontend-engineer (React UI) + llm-coding-agent (output schema / assembly)
**Date Started**:
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**Load**: `references/frontend.md`, `references/client-sdk.md`; `references/core-concepts.md` (Sessions, Runs & Streaming).

- [ ] Turn `outputSchema` (or an `assemble` tool) → `{ title, prose, imageUrl }` surfaced on `result.completed`.
- [ ] React (`apps/react`): upload photo + optional personalization form (name / age / lesson / favorite animal) → start session → stream → render the **one illustrated story page** (image + prose). Use `useEveAgent` if it supports the Vite React SPA, else the `eve/client` TS SDK directly (confirm in the loaded refs).
- [ ] Loading/streaming states while agents run; basic error surface.
- [ ] Privacy pass: confirm the uploaded photo is not retained anywhere (client, network logs, durable state) after generation.
- [ ] End-to-end manual run: photo in → illustrated story out.

#### Phase 5 Completion Report

| Question | Response |
| --- | --- |
| What was implemented? | |
| Were there any deviations from the plan? | |
| Issues/blockers encountered? | |
| How were issues resolved? | |
| Any technical debt introduced? | |
| Recommendations for next phase? | |

**Completed by**:
**Date Completed**:

#### Notes for Future Phases

- **API changes**: turn output schema `{ title, prose, imageUrl }` — bilingual phase extends with `localeVariants`.
- **UI**: single-page renderer is the base for multi-page storybook / comic / coloring-book layouts.

---

## Phase 6: Deploy, evals & privacy hardening

**Assigned to**: devops-engineer (deploy, env, auth) + llm-coding-agent (evals)
**Date Started**:
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**Load**: `references/deployment-ops.md`, `references/evals.md`; `references/core-concepts.md` (Security Model).

- [ ] Deploy per `deployment-ops.md` (Vercel or self-host). Prod env keys set. Replace `placeholderAuth()` in the eve channel with a real `AuthFn`; verify an unauthenticated prod request gets `401`.
- [ ] Evals in `evals/`: (1) perception returns scene-not-identity, (2) guardian rejects inappropriate content, (3) end-to-end yields prose + image, (4) revision loop terminates at the cap.
- [ ] Privacy hardening checklist: no image retention (verified), provider ToS confirmed (Phase 1), perception is scene-description-only, secrets only in `process.env`.

#### Phase 6 Completion Report

| Question | Response |
| --- | --- |
| What was implemented? | |
| Were there any deviations from the plan? | |
| Issues/blockers encountered? | |
| How were issues resolved? | |
| Any technical debt introduced? | |
| Recommendations for next phase? | |

**Completed by**:
**Date Completed**:

#### Notes for Future Phases

- **Deploy target + auth method**: record for the expansion phases.

---

## Out of scope for v1 (future phases / expansions)

Listed so the demo can grow without re-architecting. Each is a path from the same shared state.

- **TTS bedtime mode** — `narrate` tool via ElevenLabs (`ELEVENLABS_API_KEY`); adds `audioUrl` to output.
- **Output formats** — multi-page storybook (loop `illustrate` per page), comic strip, coloring-book line-art (line-art prompt on `illustrate`).
- **Style selection** — expose `style` (already in state) as a UI control.
- **Bilingual Hebrew/English + RTL** — set `locale: 'he'`; thread it through every tool prompt; RTL layout in the renderer. State field already present, so this is fill-in, not refactor.
- **Multi-character** — two photos → two characters; perception + architect handle a cast.
- **Continuity / series** — same child across stories. **Note:** `defineState` dies with the session, so cross-session memory needs an external store (DB/connection), not the blackboard.
- **Educational mode** — "story about the water cycle starring your kid"; architect takes a topic input.
- **Year-in-review keepsake** — several photos → one connected narrative.
- **Subagent variant** — re-model the jobs as eve subagents to demo context isolation; trades away shared `defineState` (must pass the blackboard via subagent messages).

## Execution

See `docs-claude/plans/commands-execution.md`. Phases are sequential (state flows 1 → 6).
