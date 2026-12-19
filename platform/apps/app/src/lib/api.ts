import Constants from 'expo-constants';

import { USER_AGENT } from '@sokrat/core';

/** Base URL of the Sokrat Worker from app.json `extra.apiUrl`; empty means the build has no server (all online features hide). */
export function apiUrl(): string {
  const u = (Constants.expoConfig?.extra as { apiUrl?: string } | undefined)?.apiUrl ?? '';
  return u.replace(/\/+$/, '');
}

export class ApiError extends Error {
  constructor(public status: number, public code: string) {
    super(`api ${status} ${code}`);
  }
}

const TIMEOUT_MS = 20_000;

/** JSON request to the Worker. Throws ApiError for HTTP errors and Error('offline'|'timeout') when it cannot reach it. */
export async function api<T>(method: string, path: string, opts: { token?: string | null; body?: unknown } = {}): Promise<T> {
  const base = apiUrl();
  if (!base) throw new Error('no_server');
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  let res: Response;
  try {
    res = await fetch(base + path, {
      method,
      headers: {
        'User-Agent': USER_AGENT,
        ...(opts.body !== undefined ? { 'content-type': 'application/json' } : {}),
        ...(opts.token ? { authorization: `Bearer ${opts.token}` } : {}),
      },
      ...(opts.body !== undefined ? { body: JSON.stringify(opts.body) } : {}),
      signal: ctl.signal,
    });
  } catch {
    throw new Error(ctl.signal.aborted ? 'timeout' : 'offline');
  } finally {
    clearTimeout(timer);
  }
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  let json: unknown = null;
  try { json = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
  if (!res.ok) throw new ApiError(res.status, (json as { error?: string } | null)?.error ?? 'http');
  return json as T;
}

/**
 * Like `api`, with a token that can be renewed. `getToken(false)` gives the current bearer (null for none);
 * on a 401 `getToken(true)` is asked for a renewed one and, if it differs, the request is retried once.
 */
export async function apiAuthed<T>(
  method: string,
  path: string,
  getToken: (renew: boolean) => Promise<string | null>,
  body?: unknown,
): Promise<T> {
  const first = await getToken(false);
  try {
    return await api<T>(method, path, { token: first, ...(body !== undefined ? { body } : {}) });
  } catch (e) {
    if (!(e instanceof ApiError) || e.status !== 401) throw e;
    const second = await getToken(true);
    if (!second || second === first) throw e;
    return api<T>(method, path, { token: second, ...(body !== undefined ? { body } : {}) });
  }
}
