import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SPORTS_API_PATH, localSearch, searchVenues, sportsApi } from '../src/client-api.mjs';
import { RESERVATION_URL } from '../src/catalog.mjs';

test('sportsApi posts JSON operations and safely reports server failures', async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  try {
    globalThis.fetch = async (url, init) => {
      calls.push({ url, init });
      return new Response(JSON.stringify({ value: { items: [], total: 0, filters: { campuses: [], sports: [] } } }), {
        status: 200,
        headers: { 'content-type': 'application/json' }
      });
    };
    const value = await sportsApi('search', { campus: '中区' });
    assert.deepEqual(value, { items: [], total: 0, filters: { campuses: [], sports: [] } });
    assert.equal(calls[0].url, SPORTS_API_PATH);
    assert.equal(calls[0].url, '/api/ustc-sports');
    assert.equal(calls[0].init.method, 'POST');
    assert.equal(calls[0].init.headers['content-type'], 'application/json');
    assert.deepEqual(JSON.parse(calls[0].init.body), { op: 'search', data: { campus: '中区' } });

    globalThis.fetch = async () => new Response(JSON.stringify({ error: '未知的体育场馆操作' }), { status: 400 });
    await assert.rejects(sportsApi('nope'), /未知的体育场馆操作/);

    globalThis.fetch = async () => new Response('not json', { status: 502 });
    await assert.rejects(sportsApi('search'), /未返回有效结果/);

    globalThis.fetch = async () => new Response(JSON.stringify({ value: 'bad' }), { status: 200 });
    await assert.rejects(sportsApi('search'), /未返回有效结果/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('searchVenues uses the host API and falls back to the bundled catalog when unavailable', async () => {
  const apiResult = { items: [{ id: 'api-item' }], total: 1, filters: { campuses: ['东区'], sports: ['羽毛球'] }, source: 'api' };
  const fromApi = await searchVenues({ query: '羽毛球' }, { api: async () => apiResult });
  assert.equal(fromApi.offlineFallback, false);
  assert.equal(fromApi.data.items[0].id, 'api-item');

  const fromFallback = await searchVenues(
    { campus: '中区', sport: '羽毛球', limit: 50 },
    { api: async () => { throw new Error('offline'); } }
  );
  assert.equal(fromFallback.offlineFallback, true);
  assert.equal(fromFallback.data.total, 1);
  assert.equal(fromFallback.data.items[0].id, 'central-complex');
  assert.equal(fromFallback.data.items[0].reservation.officialUrl, RESERVATION_URL);

  const invalidApi = await searchVenues(
    { query: '游泳' },
    { api: async () => ({ nope: true }) }
  );
  assert.equal(invalidApi.offlineFallback, true);
  assert.equal(invalidApi.data.total, 2);

  const controller = new AbortController();
  controller.abort();
  const abortError = Object.assign(new Error('aborted'), { name: 'AbortError' });
  await assert.rejects(
    searchVenues({}, { signal: controller.signal, api: async () => { throw abortError; } }),
    /aborted/
  );

  const local = localSearch({ query: '周一闭馆' });
  assert.equal(local.total, 2);
});

test('built client bundle registers a service card and renders with or without host kit', () => {
  const bundle = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8');
  assert.ok(bundle.startsWith("window.__ModuleLoader__.load({id:'dsh-ustc-sports',factory:require=>{"));
  assert.equal(bundle.includes('react/jsx-runtime'), false);
  assert.equal(bundle.includes('react/jsx-dev-runtime'), false);
  assert.equal(bundle.includes('@modelcontextprotocol'), false);
  assert.equal(bundle.includes('schoolRequest'), false);

  let loadedModule = null;
  const registered = [];
  let disposed = false;
  const uiSymbol = Symbol.for('dsh-ustc-campus.ui.v1');
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(entry) {
          loadedModule = entry;
        }
      }
    },
    setInterval: () => 1,
    clearInterval: () => {},
    console
  };
  sandbox[uiSymbol] = {
    registerServiceCard(spec) {
      registered.push(spec);
      return () => {
        disposed = true;
      };
    }
  };
  sandbox.globalThis = sandbox;

  vm.runInNewContext(bundle, sandbox);
  assert.equal(loadedModule?.id, 'dsh-ustc-sports');
  const moduleExports = loadedModule.factory((id) => {
    assert.equal(id, 'react');
    return React;
  });
  assert.deepEqual(Array.from(moduleExports.inject), []);

  let cleanup = null;
  moduleExports.apply({
    effect(fn) {
      cleanup = fn();
    }
  });
  assert.equal(registered.length, 1);
  const spec = registered[0];
  assert.equal(spec.id, 'dsh-ustc-sports');
  assert.equal(spec.pluginId, 'dsh-ustc-sports');
  assert.equal(spec.title, '体育场馆');
  assert.equal(spec.area, 'main');
  assert.equal(typeof spec.Component, 'function');

  const fallbackHtml = renderToStaticMarkup(React.createElement(spec.Component, { active: false }));
  assert.match(fallbackHtml, /体育场馆/);
  assert.match(fallbackHtml, /找到 32 个场馆/);
  assert.match(fallbackHtml, /东区羽毛球馆/);
  assert.match(fallbackHtml, /官方预约入口/);
  assert.match(fallbackHtml, /href="https:\/\/sport\.ustc\.edu\.cn\/"/);
  assert.match(fallbackHtml, /target="_blank"/);
  assert.match(fallbackHtml, /rel="noopener noreferrer"/);
  assert.match(fallbackHtml, /<search aria-label="筛选体育场馆">/);
  assert.match(fallbackHtml, /type="search"/);
  assert.match(fallbackHtml, /<label[^>]+for="[^"]+">搜索场馆或运动<\/label>/);
  assert.match(fallbackHtml, /role="status" aria-live="polite"/);
  assert.match(fallbackHtml, /uc-badge--success/);

  const kitHtml = renderToStaticMarkup(React.createElement(spec.Component, {
    active: false,
    kit: {
      MdBadge: ({ tone = 'neutral', children }) => React.createElement('span', { className: `kit-badge kit-badge--${tone}` }, children),
      MdButton: ({ variant = 'tonal', size = 'sm', className: extraClass = '', children, ...rest }) => React.createElement('button', { ...rest, className: `kit-btn kit-btn--${variant} kit-btn--${size} ${extraClass}`.trim() }, children),
      MdStatusBanner: ({ tone = 'info', children }) => React.createElement('div', { className: `kit-banner kit-banner--${tone}` }, children),
      SafeLink: ({ href, className = '', showIcon = false, children, ...rest }) => React.createElement('a', { href, className, target: '_blank', rel: 'noopener noreferrer', ...rest }, children)
    }
  }));
  assert.match(kitHtml, /kit-badge kit-badge--primary/);
  assert.match(kitHtml, /kit-btn kit-btn--tonal/);
  assert.match(kitHtml, /class="uc-btn uc-btn--filled uc-btn--sm us-action-link"/);
  assert.match(kitHtml, /href="https:\/\/sport\.ustc\.edu\.cn\/"/);

  cleanup();
  assert.equal(disposed, true);
});

test('built client bundle also loads when the campus UI registry is absent', () => {
  const bundle = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8');
  let loadedModule = null;
  let intervalMs = null;
  let cleared = false;
  const sandbox = {
    window: { __ModuleLoader__: { load(entry) { loadedModule = entry; } } },
    setInterval: (fn, ms) => { intervalMs = ms; return { unref() {} }; },
    clearInterval: () => { cleared = true; },
    console
  };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(bundle, sandbox);
  const moduleExports = loadedModule.factory(() => React);
  let cleanup = null;
  moduleExports.apply({ effect(fn) { cleanup = fn(); } });
  assert.equal(intervalMs, 100);
  cleanup();
  assert.equal(cleared, true);
});
