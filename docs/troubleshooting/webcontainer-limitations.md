# WebContainer Limitations and Troubleshooting

## Expected constraints

Bolt relies on StackBlitz WebContainers for in-browser execution. That means:

- Node.js and npm-style workflows are the primary supported path.
- Native binaries and toolchains outside the WebContainer support envelope may fail.
- Long-running or resource-heavy workloads can behave differently from a full VM.
- Browser support matters: local development and preview behavior can vary by browser version.

## Common issues

### `pnpm run start` fails before Wrangler starts

Likely cause:

- `.env.local` is missing, or
- `ANTHROPIC_API_KEY` is not set.

Fix:

1. Copy `.env.example` to `.env.local`.
2. Set a valid `ANTHROPIC_API_KEY`.
3. Re-run `pnpm run start`.

### The app loads but chat requests fail immediately

Likely cause:

- the Anthropic key is missing or blank in the active runtime environment.

Fix:

- For local development, export the key or set it in `.env.local`.
- For deployed environments, configure the Cloudflare secret bound to `ANTHROPIC_API_KEY`.

### Browser-based execution behaves differently from local Node expectations

Likely cause:

- the generated project depends on unsupported native modules, binaries, or runtime assumptions.

Fix:

- Prefer JavaScript/TypeScript-first templates for the first iteration.
- Keep backend scaffolds aligned with what WebContainers can run in-browser.
- Add graceful degradation or alternate execution plans in later integration PRs.

## Known limitations

- No server-side persistence or recovery exists if the browser context is lost.
- The current runtime model only supports file and shell actions.
- Local preview still mirrors Cloudflare Pages behavior; it is not a full production substitute.
