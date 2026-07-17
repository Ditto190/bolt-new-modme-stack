import { env } from 'node:process';
import { afterEach, describe, expect, it } from 'vitest';
import { getAPIKey } from './api-key';

describe('getAPIKey', () => {
  const originalApiKey = env.ANTHROPIC_API_KEY;

  afterEach(() => {
    if (originalApiKey === undefined) {
      delete env.ANTHROPIC_API_KEY;
    } else {
      env.ANTHROPIC_API_KEY = originalApiKey;
    }
  });

  it('prefers the local shell environment key when present', () => {
    env.ANTHROPIC_API_KEY = ' local-key ';

    expect(getAPIKey({ ANTHROPIC_API_KEY: 'cloudflare-key' } as Env)).toBe('local-key');
  });

  it('falls back to the Cloudflare binding when the shell environment key is missing', () => {
    delete env.ANTHROPIC_API_KEY;

    expect(getAPIKey({ ANTHROPIC_API_KEY: ' cloudflare-key ' } as Env)).toBe('cloudflare-key');
  });

  it('throws a clear error when no Anthropic key is configured', () => {
    delete env.ANTHROPIC_API_KEY;

    expect(() => getAPIKey({ ANTHROPIC_API_KEY: '   ' } as Env)).toThrow(/Missing ANTHROPIC_API_KEY/);
  });
});
