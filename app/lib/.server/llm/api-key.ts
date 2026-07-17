import { env } from 'node:process';

export function getAPIKey(cloudflareEnv: Env) {
  /**
   * The `cloudflareEnv` is only used when deployed or when previewing locally.
   * In development the environment variables are available through `env`.
   */
  const apiKey = env.ANTHROPIC_API_KEY?.trim() || cloudflareEnv.ANTHROPIC_API_KEY?.trim();

  if (!apiKey) {
    throw new Error(
      'Missing ANTHROPIC_API_KEY. Copy .env.example to .env.local for local development or configure the Cloudflare secret before previewing/deploying.',
    );
  }

  return apiKey;
}
