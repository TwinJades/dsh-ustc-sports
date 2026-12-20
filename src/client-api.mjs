import { searchCatalog } from './search.mjs';

export const SPORTS_API_PATH = '/api/ustc-sports';

/**
 * POST a JSON operation to the plugin's own host route. Mirrors the convention
 * used by other DSH campus plugins: `{ op, data }` -> `{ value }` or `{ error }`.
 */
export async function sportsApi(op, data = {}, signal) {
  const response = await fetch(SPORTS_API_PATH, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ op, data }),
    signal
  });
  let body = null;
  try {
    body = await response.json();
  } catch {
    throw new Error('体育场馆服务未返回有效结果');
  }
  if (!response.ok) {
    const message = typeof body?.error === 'string' && body.error
      ? body.error
      : '体育场馆服务异常';
    throw new Error(message);
  }
  if (!body || typeof body !== 'object' || !body.value || typeof body.value !== 'object') {
    throw new Error('体育场馆服务未返回有效结果');
  }
  return body.value;
}

export function localSearch(filters = {}) {
  return searchCatalog(filters);
}

/**
 * Query the host route first, and transparently use the bundled offline catalog
 * if the route is unavailable. Aborts are always rethrown.
 */
export async function searchVenues(filters = {}, { signal, api = sportsApi } = {}) {
  try {
    const value = await api('search', filters, signal);
    if (!value || !Array.isArray(value.items) || !value.filters) {
      throw new Error('invalid search payload');
    }
    return { data: value, offlineFallback: false };
  } catch (error) {
    if (signal?.aborted || error?.name === 'AbortError') throw error;
    return { data: localSearch(filters), offlineFallback: true };
  }
}
