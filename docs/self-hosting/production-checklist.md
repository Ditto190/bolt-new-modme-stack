# Self-hosting Production Checklist

## What changed in PR-1

- Added a checked-in `.env.example` so operators can bootstrap `.env.local` consistently.
- Hardened local preview binding generation in `bindings.sh`.
- Added fail-fast Anthropic key validation for local preview and deployed runtime requests.

## Deployment checklist

- [ ] Pin Node.js to `20.15.1` and pnpm to `9.4.0` to match CI and documented local setup.
- [ ] Provision `ANTHROPIC_API_KEY` as a Cloudflare secret for deployed environments.
- [ ] Keep `.env.local` out of version control and use `.env.example` as the only committed env template.
- [ ] Run `pnpm install`, `pnpm run build`, `pnpm run typecheck`, and `pnpm run test` before deployment.
- [ ] Use `pnpm run preview` or `pnpm run start` to validate the production-style bundle locally.
- [ ] Review WebContainer limitations before enabling stacks that require unsupported native tooling.
- [ ] Confirm Cloudflare Pages/Workers configuration in `wrangler.toml` matches the intended environment.
- [ ] Document any environment-specific auth, rate limiting, or deployment controls introduced in later PRs.

## Migration / rollback notes

- Existing `.env.local` workflows continue to work.
- If the stricter secret validation blocks startup, restore a valid `ANTHROPIC_API_KEY` rather than bypassing the validation.
- Rolling back this PR removes documentation and error messaging improvements but does not require a data migration.

## Known limitations

- Production auth, rate limiting, and secret rotation policies are not yet implemented.
- Persistence remains browser-local; there is no server-side project history yet.
- Deployment remains Cloudflare-oriented; multi-provider adapters are future work.
