import assert from 'node:assert/strict';
import test from 'node:test';
import { apply } from '../src/host.mjs';
import { RESERVATION_URL } from '../src/catalog.mjs';

function harness({ withExt = true, withConnection = true, extRejects = false } = {}) {
  const provided = {};
  const disposers = [];
  const extCalls = [];
  let route = null;
  let routeDisposed = false;
  let pluginDisposed = false;

  const ext = {
    registerPlugin(manifest, setup) {
      extCalls.push(manifest);
      if (extRejects) return { ok: false, error: 'mock rejection', dispose() {} };
      const disposersForSetup = [];
      if (typeof setup === 'function') {
        setup({ onDispose(fn) { disposersForSetup.push(fn); } });
      }
      return {
        ok: true,
        dispose() {
          pluginDisposed = true;
          for (const fn of disposersForSetup.splice(0)) fn();
        }
      };
    }
  };

  const ctx = {
    provide(name, value) {
      provided[name] = value;
    },
    effect(fn) {
      const cleanup = fn();
      if (typeof cleanup === 'function') disposers.push(cleanup);
    },
    inject(names, callback) {
      const list = Array.isArray(names) ? names : [names];
      if (list.includes('ustcCampusExt') && withExt) {
        const cleanup = callback({ ustcCampusExt: ext });
        if (typeof cleanup === 'function') disposers.push(cleanup);
      }
      if (list.includes('connection') && withConnection) {
        const cleanup = callback({
          connection: {
            fetch: {
              register(spec) {
                route = spec;
                return () => {
                  routeDisposed = true;
                };
              }
            }
          }
        });
        if (typeof cleanup === 'function') disposers.push(cleanup);
      }
    }
  };

  apply(ctx);

  async function post(op, data, overrides = {}) {
    const headers = {
      'content-type': 'application/json',
      ...(overrides.headers ?? {})
    };
    const body = overrides.rawBody !== undefined
      ? overrides.rawBody
      : JSON.stringify(overrides.body ?? { op, data });
    return route.fetch(new Request('http://localhost/api/ustc-sports', {
      method: 'POST',
      headers,
      body
    }));
  }

  return {
    provided,
    route,
    extCalls,
    pluginDisposed: () => pluginDisposed,
    routeDisposed: () => routeDisposed,
    post,
    close() {
      while (disposers.length > 0) disposers.pop()();
    }
  };
}

test('host provides the catalog service, registers the API route and optional campus plugin', async (t) => {
  const h = harness();
  t.after(() => h.close());

  assert.equal(h.route.path, '/api/ustc-sports');
  assert.deepEqual(h.route.methods, ['POST']);
  assert.equal(h.route.requestBody, 'streaming');
  assert.ok(h.provided.ustcSports);
  assert.equal(h.provided.ustcSports.version, '0.1.0');
  assert.equal(typeof h.provided.ustcSports.search, 'function');
  assert.equal(h.provided.ustcSports.meta().venueCount, 32);
  assert.equal(h.provided.ustcSports.search({ query: '游泳' }).total, 2);

  assert.equal(h.extCalls.length, 1);
  assert.equal(h.extCalls[0].id, 'dsh-ustc-sports');
  assert.equal(h.extCalls[0].name, '科大体育场馆');
  assert.equal(h.extCalls[0].version, '0.1.0');
  assert.equal(h.extCalls[0].api, '^1');
  assert.deepEqual(h.extCalls[0].capabilities, []);
  assert.equal(h.extCalls[0].repository, 'https://github.com/TwinJades/dsh-ustc-sports');

  const res = await h.post('search', { campus: '中区', sport: '羽毛球' });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('cache-control'), 'no-store');
  const body = await res.json();
  assert.equal(body.value.total, 1);
  assert.equal(body.value.items[0].id, 'central-complex');
  assert.equal(body.value.items[0].reservation.officialUrl, RESERVATION_URL);
  assert.equal(body.value.items[0].reservation.handoffOnly, true);
  assert.equal(body.value.reservation.autoBooking, false);

  const metaRes = await h.post('meta', {});
  assert.equal(metaRes.status, 200);
  assert.equal((await metaRes.json()).value.venueCount, 32);

  h.close();
  assert.equal(h.pluginDisposed(), true);
  assert.equal(h.routeDisposed(), true);
});

test('route validates JSON content type, body shape, operations and search fields', async (t) => {
  const h = harness();
  t.after(() => h.close());

  const wrongType = await h.post('search', {}, { headers: { 'content-type': 'text/plain' } });
  assert.equal(wrongType.status, 415);
  assert.equal(wrongType.headers.get('cache-control'), 'no-store');
  assert.match((await wrongType.json()).error, /JSON/);

  const broken = await h.post('search', {}, { rawBody: '{' });
  assert.equal(broken.status, 400);
  assert.match((await broken.json()).error, /JSON/);

  const topArray = await h.post('search', {}, { rawBody: '[]' });
  assert.equal(topArray.status, 400);

  const badData = await h.post('search', {}, { body: { op: 'search', data: [] } });
  assert.equal(badData.status, 400);

  const unknown = await h.post('unknown-op', {});
  assert.equal(unknown.status, 400);
  assert.match((await unknown.json()).error, /未知/);

  const cases = [
    [{ query: 123 }, /query/],
    [{ query: 'x'.repeat(101) }, /query/],
    [{ campus: { value: '中区' } }, /campus/],
    [{ campus: 'x'.repeat(31) }, /campus/],
    [{ sport: ['羽毛球'] }, /sport/],
    [{ sport: 'x'.repeat(31) }, /sport/],
    [{ limit: 0 }, /limit/],
    [{ limit: 51 }, /limit/],
    [{ limit: 1.5 }, /limit/],
    [{ limit: '5' }, /limit/]
  ];
  for (const [data, pattern] of cases) {
    const res = await h.post('search', data);
    assert.equal(res.status, 400, JSON.stringify(data));
    assert.match((await res.json()).error, pattern);
  }

  const tooLarge = await h.post('search', { query: 'a'.repeat(70 * 1024) }, { rawBody: JSON.stringify({ op: 'search', data: { query: 'a'.repeat(70 * 1024) } }) });
  assert.equal(tooLarge.status, 400);
  assert.match((await tooLarge.json()).error, /太大/);
});

test('host works standalone without campus workbench or connection route', async () => {
  const noExt = harness({ withExt: false });
  assert.equal(noExt.extCalls.length, 0);
  assert.equal(noExt.provided.ustcSports.meta().venueCount, 32);
  assert.equal(noExt.route.path, '/api/ustc-sports');
  assert.equal((await (await noExt.post('search', { query: '周一闭馆' })).json()).value.total, 2);
  noExt.close();

  const noRoute = harness({ withConnection: false });
  assert.ok(noRoute.provided.ustcSports);
  assert.equal(noRoute.route, null);
  noRoute.close();
});

test('campus plugin registration failure does not break the standalone host', async () => {
  const h = harness({ extRejects: true });
  assert.equal(h.extCalls.length, 1);
  assert.equal(h.provided.ustcSports.meta().venueCount, 32);
  const res = await h.post('search', { query: '游泳' });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).value.total, 2);
  h.close();
  assert.equal(h.pluginDisposed(), false);
});
