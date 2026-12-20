import assert from 'node:assert/strict';
import test from 'node:test';
import { RESERVATION_URL } from '../src/catalog.mjs';
import { getCatalogMeta, searchCatalog } from '../src/search.mjs';

const names = (result) => result.items.map((item) => item.name);

test('empty query returns the full catalog in stable order with handoff metadata', () => {
  const result = searchCatalog();
  assert.equal(result.total, 32);
  assert.equal(result.items.length, 32);
  assert.equal(result.returned, 32);
  assert.equal(result.items[0].id, 'east-track');
  assert.equal(result.items.at(-1).id, 'taihu-field');
  assert.deepEqual(result.filters.campuses, ['东区', '中区', '西区', '南区', '高新园区', '太湖路园区']);
  assert.equal(result.filters.sports.length, 15);
  assert.equal(result.reservation.officialUrl, RESERVATION_URL);
  assert.equal(result.reservation.handoffOnly, true);
  assert.equal(result.reservation.autoBooking, false);
  assert.match(result.disclaimer, /2026-12-21/);
  assert.match(result.disclaimer, /2025-11-20/);
  assert.equal(result.sources.length, 15);
  assert.equal(result.policy.cancelBeforeMinutes, 60);

  for (const item of result.items) {
    assert.equal(item.reservation.officialUrl, RESERVATION_URL);
    assert.equal(item.reservation.handoffOnly, true);
    assert.ok(item.opening.display.includes(item.opening.hours));
    assert.ok(item.sources.length > 0);
    assert.equal(item.verifiedAt, '2026-12-21');
  }
  assert.deepEqual(searchCatalog(), result, 'search output must be deterministic');
});

test('campus and sport filters accept canonical names and aliases', () => {
  const central = searchCatalog({ campus: '中区' });
  assert.equal(central.total, 6);
  assert.ok(central.items.every((item) => item.campus === '中区'));
  assert.deepEqual(searchCatalog({ campus: '中校区' }).items.map((item) => item.id), central.items.map((item) => item.id));
  assert.equal(searchCatalog({ campus: '全部' }).total, 32);
  assert.equal(searchCatalog({ campus: '' }).total, 32);

  const badminton = searchCatalog({ sport: '羽毛球' });
  assert.equal(badminton.total, 4);
  assert.deepEqual(names(badminton), ['东区羽毛球馆', '中区综合馆', '西区气膜馆', '高新园区羽毛球馆']);
  assert.deepEqual(searchCatalog({ sport: 'badminton' }).items.map((item) => item.id), badminton.items.map((item) => item.id));

  const combined = searchCatalog({ campus: '中区', sport: '羽毛球' });
  assert.equal(combined.total, 1);
  assert.deepEqual(names(combined), ['中区综合馆']);
  assert.equal(combined.items[0].opening.display, '08:00–23:00 · 不闭馆');
  assert.equal(combined.items[0].reservation.label, '需要预约');
  assert.ok(combined.items[0].sources.some((source) => source.id === 'central-badminton-2026'));

  const none = searchCatalog({ campus: '高新区', sport: '游泳' });
  assert.equal(none.total, 0);
  assert.deepEqual(none.items, []);
  assert.match(none.hints[0], /没有找到匹配的场馆/);

  assert.equal(searchCatalog({ sport: 'track' }).total, 4);
  assert.equal(searchCatalog({ sport: '体操' }).total, 1);
  assert.equal(searchCatalog({ sport: '台球' }).total, 1);
  assert.equal(searchCatalog({ sport: '门球' }).total, 1);
  assert.deepEqual(names(searchCatalog({ sport: '排球' })), ['中区综合馆']);
  assert.deepEqual(names(searchCatalog({ sport: '气排球' })), ['南区体育馆']);
  assert.deepEqual(names(searchCatalog({ sport: 'volleyball' })), ['中区综合馆']);
});

test('keyword search matches names, sports, campus combinations and body facts', () => {
  assert.deepEqual(names(searchCatalog({ query: '游泳' })), ['中区游泳馆', '南区室外游泳池']);
  assert.deepEqual(names(searchCatalog({ query: '中区羽毛球' })), ['中区综合馆']);
  assert.deepEqual(names(searchCatalog({ query: '高新 乒乓球' })), ['高新园区乒乓球馆']);
  assert.equal(searchCatalog({ query: 'table tennis' }).total, 3);
  assert.equal(searchCatalog({ query: 'ping pong' }).total, 3);
  assert.deepEqual(names(searchCatalog({ query: '周一闭馆' })), ['东区师活文体中心健身房', '中区游泳馆']);
  assert.deepEqual(names(searchCatalog({ query: '南区 排球' })), ['南区体育馆']);
  assert.deepEqual(names(searchCatalog({ query: '太湖路 运动场' })), ['太湖路园区运动场']);

  const ice = searchCatalog({ query: '西区气膜馆 冰上' });
  assert.equal(ice.total, 1);
  assert.equal(ice.items[0].id, 'west-air-dome');
  assert.equal(ice.items[0].tips.length, 2);
  assert.ok(ice.items[0].sources.some((source) => source.id === 'ice-rink-2026'));

  const notRequired = searchCatalog({ query: '无需预约' });
  assert.equal(notRequired.total, 5);
  assert.ok(notRequired.items.every((item) => item.reservation.mode === 'not_required'));

  const eastCampus = searchCatalog({ query: 'east badminton' });
  assert.deepEqual(names(eastCampus), ['东区羽毛球馆']);

  const partial = searchCatalog({ query: '暂未公开' });
  assert.deepEqual(names(partial), ['南区室外游泳池', '太湖路园区运动场']);
  assert.ok(partial.items.every((item) => item.coverage === 'partial'));
});

test('unknown query or filter values return empty results with hints instead of throwing', () => {
  const noMatch = searchCatalog({ query: '高尔夫' });
  assert.equal(noMatch.total, 0);
  assert.deepEqual(noMatch.items, []);
  assert.match(noMatch.hints[0], /没有找到匹配的场馆/);

  const unknownCampus = searchCatalog({ campus: '苏州' });
  assert.equal(unknownCampus.total, 0);
  assert.deepEqual(unknownCampus.items, []);
  assert.equal(unknownCampus.unmatchedFilters[0].type, 'campus');
  assert.equal(unknownCampus.unmatchedFilters[0].value, '苏州');
  assert.match(unknownCampus.hints[0], /未识别校区.*苏州/);
  assert.match(unknownCampus.hints[0], /太湖路园区/);

  const unknownSport = searchCatalog({ sport: '滑雪' });
  assert.equal(unknownSport.total, 0);
  assert.equal(unknownSport.unmatchedFilters[0].type, 'sport');
  assert.match(unknownSport.hints[0], /未识别运动项目.*滑雪/);

  assert.equal(searchCatalog(null).total, 32);
  assert.equal(searchCatalog('bad').total, 32);
  assert.equal(searchCatalog({ query: 123, campus: {}, sport: [] }).total, 32);
});

test('limit is clamped, total is preserved, and input objects are not mutated', () => {
  const one = searchCatalog({ limit: 1 });
  assert.equal(one.total, 32);
  assert.equal(one.items.length, 1);
  assert.equal(one.returned, 1);
  assert.equal(one.limit, 1);

  assert.equal(searchCatalog({ limit: 0 }).limit, 1);
  assert.equal(searchCatalog({ limit: -5 }).limit, 1);
  assert.equal(searchCatalog({ limit: 999 }).limit, 50);
  assert.equal(searchCatalog({ limit: 999 }).items.length, 32);
  assert.equal(searchCatalog({ limit: '5' }).limit, 50);
  assert.equal(searchCatalog({ limit: 10.9 }).limit, 10);

  const input = { campus: '中区', sport: '羽毛球', limit: 5 };
  const snapshot = structuredClone(input);
  const result = searchCatalog(input);
  assert.equal(result.total, 1);
  assert.deepEqual(input, snapshot);
});

test('catalog metadata exposes facets, policy and sources without runtime timestamps', () => {
  const meta = getCatalogMeta();
  assert.equal(meta.venueCount, 32);
  assert.equal(meta.catalogVersion, '2026.12.21');
  assert.equal(meta.verifiedAt, '2026-12-21');
  assert.equal(meta.reservationUrl, RESERVATION_URL);
  assert.equal(meta.handoffOnly, true);
  assert.equal(meta.autoBooking, false);
  assert.equal(meta.campuses.length, 6);
  assert.equal(meta.sports.length, 15);
  assert.equal(meta.sources.length, 15);
  assert.equal(meta.policy.systemNote.includes('统一身份认证'), true);
  assert.deepEqual(getCatalogMeta(), meta);
});
