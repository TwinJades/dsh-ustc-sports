import {
  MAX_FILTER_LENGTH,
  MAX_LIMIT,
  MAX_QUERY_LENGTH,
  getCatalogMeta,
  searchCatalog
} from './search.mjs';

const MAX_BODY_BYTES = 64 * 1024;

export class InputError extends Error {}

async function readJsonBody(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new InputError('请求为空');
  const parts = [];
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) throw new InputError('请求太大');
      parts.push(value);
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  let parsed;
  try {
    parsed = JSON.parse(Buffer.concat(parts).toString('utf8'));
  } catch {
    throw new InputError('无法解析 JSON 请求');
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new InputError('请求格式无效');
  }
  if (parsed.data != null && (typeof parsed.data !== 'object' || Array.isArray(parsed.data))) {
    throw new InputError('请求格式无效');
  }
  return parsed;
}

function validateSearchData(raw) {
  const data = raw ?? {};
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new InputError('请求格式无效');
  const result = {};
  for (const [key, maxLength] of [['query', MAX_QUERY_LENGTH], ['campus', MAX_FILTER_LENGTH], ['sport', MAX_FILTER_LENGTH]]) {
    const value = data[key];
    if (value === undefined || value === null) continue;
    if (typeof value !== 'string') throw new InputError(`${key} 必须为字符串`);
    if (value.length > maxLength) throw new InputError(`${key} 超过长度限制`);
    result[key] = value;
  }
  if (data.limit !== undefined && data.limit !== null) {
    if (!Number.isInteger(data.limit) || data.limit < 1 || data.limit > MAX_LIMIT) {
      throw new InputError(`limit 必须为 1–${MAX_LIMIT} 的整数`);
    }
    result.limit = data.limit;
  }
  return result;
}

export function createSportsRouteHandler() {
  const operations = new Map([
    ['search', (data) => searchCatalog(validateSearchData(data))],
    ['meta', () => getCatalogMeta()]
  ]);

  return async function fetch(request) {
    const headers = { 'cache-control': 'no-store' };
    const type = request.headers.get('content-type') ?? '';
    if (type.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
      return Response.json({ error: '仅支持 JSON 请求' }, { status: 415, headers });
    }
    try {
      const body = await readJsonBody(request);
      const handler = operations.get(body.op);
      if (!handler) throw new InputError('未知的体育场馆操作');
      const value = await handler(body.data ?? {});
      return Response.json({ value }, { headers });
    } catch (error) {
      if (error instanceof InputError) {
        return Response.json({ error: error.message }, { status: 400, headers });
      }
      return Response.json({ error: '体育场馆服务异常，请稍后重试' }, { status: 500, headers });
    }
  };
}
