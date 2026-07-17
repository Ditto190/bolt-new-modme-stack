# ADR 0001: Self-host foundation starts with env and operator hardening

## Status

Accepted

## Context

This fork is intended to evolve from upstream Bolt into a self-hosted ModMe-style full-stack builder, but the current repository still assumes a mostly upstream-local workflow:

- a single required secret (`ANTHROPIC_API_KEY`),
- ad hoc `.env.local` creation,
- local preview via `bindings.sh`,
- minimal operator documentation.

Before adding orchestration or generation features, contributors need a deterministic and safer way to bootstrap local and production-style environments.

## Decision

The first integration PR hardens the self-host foundation by:

1. checking in a safe `.env.example`,
2. making runtime secret lookup fail fast with a clear remediation message,
3. making `bindings.sh` fail clearly when preview bindings cannot be derived,
4. adding architecture, production checklist, and WebContainer troubleshooting docs.

## Alternatives considered

### Delay docs until after feature integration

Rejected because the problem statement makes self-host clarity and operator guidance a non-negotiable requirement.

### Jump directly to auth, persistence, and orchestration abstractions

Rejected for PR-1 because it would increase coupling and review scope before the baseline setup path is well documented.

## Consequences

- Local setup is clearer and less error-prone.
- Missing Anthropic secrets are surfaced earlier with actionable messages.
- Future PRs can build on a shared operator vocabulary without re-documenting the baseline environment each time.
- Deeper security and startup diagnostics remain follow-up work in PR-2 and beyond.
