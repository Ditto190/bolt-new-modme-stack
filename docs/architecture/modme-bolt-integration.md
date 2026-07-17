# ModMe + Bolt Integration Blueprint

## Recon Summary

This repository is still structurally aligned with upstream `stackblitz/bolt.new`: a single Remix application backed by Cloudflare Pages/Workers conventions, with WebContainer execution on the client and browser-side IndexedDB persistence for chat history.

### Architecture map

```mermaid
flowchart LR
  UI[Remix UI + React chat/workbench] --> API[/app/routes/api.chat.ts]
  API --> LLM[/app/lib/.server/llm/stream-text.ts]
  LLM --> Claude[Anthropic model]
  API --> Parser[/app/lib/runtime/message-parser.ts]
  Parser --> Workbench[/app/lib/stores/workbench.ts]
  Workbench --> Runner[/app/lib/runtime/action-runner.ts]
  Runner --> WebContainer[/app/lib/webcontainer/index.ts]
  UI --> Persistence[/app/lib/persistence/db.ts]
```

### Critical packages and files

| Area | Key files | Notes |
| --- | --- | --- |
| Remix entrypoints | `/app/root.tsx`, `/app/routes/_index.tsx`, `/app/routes/chat.$id.tsx` | Main app shell and chat routes |
| LLM pipeline | `/app/routes/api.chat.ts`, `/app/lib/.server/llm/*` | Streaming chat endpoint and Anthropic integration |
| Artifact/action parsing | `/app/lib/runtime/message-parser.ts`, `/app/types/actions.ts`, `/app/types/artifact.ts` | Parses Bolt XML tags into runnable actions |
| Runtime execution | `/app/lib/runtime/action-runner.ts`, `/app/lib/webcontainer/index.ts` | Sequential file/shell execution inside WebContainer |
| Client state | `/app/lib/stores/*.ts` | Nanostore-based UI/workbench state |
| Persistence | `/app/lib/persistence/db.ts`, `/app/lib/persistence/useChatHistory.ts` | IndexedDB-backed local chat history |
| Deployment/runtime config | `/wrangler.toml`, `/bindings.sh`, `/worker-configuration.d.ts` | Cloudflare Pages local/remote runtime integration |

### Execution flow

1. The user submits a prompt from the Remix chat UI.
2. `/app/routes/api.chat.ts` streams the request to Anthropic through `streamText()`.
3. The assistant response is parsed for `<boltArtifact>` and `<boltAction>` tags.
4. Artifact callbacks populate the workbench store.
5. Action callbacks are queued into `ActionRunner`, which applies file writes and shell commands inside WebContainer.
6. Chat history is mirrored into IndexedDB for local persistence.

### Current extension points for ModMe features

1. **LLM prompt/system contract**  
   `/app/lib/.server/llm/prompts.ts` is the primary insertion point for ModMe-style orchestration instructions and schema-aware UI generation constraints.
2. **Action model**  
   `/app/types/actions.ts` and `/app/lib/runtime/action-runner.ts` can evolve from `file | shell` into a more modular action/event system.
3. **Workbench state**  
   `/app/lib/stores/workbench.ts` is the natural place to attach richer artifact metadata, execution traces, and persisted iteration state.
4. **Persistence boundary**  
   `/app/lib/persistence` currently stores chat history only; future PRs can extend this to project state and regeneration checkpoints without rewriting the chat UX first.

## Gap Analysis

| Requirement | Current state | Gap |
| --- | --- | --- |
| Self-host setup guidance | Basic local setup in `CONTRIBUTING.md` | Needs production-oriented docs and safer startup expectations |
| Agent orchestration loop | Single streamed chat pipeline | No explicit orchestration/event abstraction yet |
| Generative UI schema pipeline | Prompt-only artifact contract | No schema registry, validation, or reusable UI primitives |
| Full-stack scaffold/edit/redeploy loop | WebContainer file + shell actions | No persisted project snapshots or regeneration strategy |
| Deploy adapter abstraction | Cloudflare Pages oriented scripts | No provider abstraction or preflight checks |

## Dependency / Risk Matrix

| Initiative | Depends on | Primary risks | Mitigation |
| --- | --- | --- | --- |
| PR-1 Self-host hardening | Existing Remix/Cloudflare setup | Confusing local startup, secret misconfiguration | Fail-fast key validation, checked-in env example, docs |
| PR-2 Startup diagnostics | PR-1 env conventions | False positives or noisy startup checks | Keep diagnostics read-only and actionable |
| PR-4 Orchestration/event model | Stable action parsing/runtime seams | Tight coupling to current XML artifact format | Introduce adapters before new action types |
| PR-5 Generative UI schemas | PR-4 event model | Schema drift and invalid UI generation | Add explicit validation and test fixtures |
| PR-6 Iterative persistence | PR-4/PR-5 | IndexedDB-only storage limits, migration complexity | Start with local project snapshots and versioned metadata |
| PR-9 Deploy adapter MVP | Stable build outputs + env model | Provider-specific coupling | Define adapter interface before first provider |

## Prioritized Backlog

### P0

- PR-1: Self-host setup hardening + docs
- PR-2: Config/env validation and startup diagnostics
- PR-3: Architecture docs and ADR baseline

### P1

- PR-4: Agent orchestration interfaces + event model
- PR-5: Generative UI schema pipeline integration
- PR-6: Iterative regeneration/edit loop + state persistence

### P2

- PR-7: Backend/API scaffolding support
- PR-8: Data contract generation + validation
- PR-9: Deployment adapter MVP
- PR-10: E2E prompt → run → edit → deploy flow coverage
- PR-11: Security review checklist and mitigations
- PR-12: Release playbook and operator runbook

## Milestone Plan and Effort Estimates

| PR | Scope | Estimate |
| --- | --- | --- |
| PR-1 | Self-host setup hardening + docs | 1-2 days |
| PR-2 | Config/env validation and startup diagnostics | 1-2 days |
| PR-3 | System diagrams + ADRs | 0.5-1 day |
| PR-4 | Orchestration/event interfaces | 2-3 days |
| PR-5 | Generative UI schema pipeline | 3-5 days |
| PR-6 | Regeneration loop + persistence | 3-5 days |
| PR-7 | Backend/API scaffolding | 2-4 days |
| PR-8 | Data contracts + validation | 2-3 days |
| PR-9 | Deploy adapter MVP | 2-3 days |
| PR-10 to PR-12 | E2E, security, release readiness | 3-5 days combined |

## Immediate PR Scope

This PR intentionally limits itself to:

1. self-host setup hardening around secrets and preview startup,
2. checked-in architecture and operator docs,
3. a minimal test for the new key-validation behavior.

It does **not** yet introduce new orchestration abstractions, storage models, or deployment adapters.
