import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CAMPUSES,
  CATALOG_VERSION,
  POLICY,
  RESERVATION_MODE_LABELS,
  RESERVATION_URL,
  SOURCES,
  SOURCE_MAP,
  SPORTS,
  VENUES,
  VERIFIED_AT
} from '../src/catalog.mjs';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function assertOfficialUrl(value, label) {
  const url = new URL(value);
  assert.equal(url.protocol, 'https:', `${label} should use HTTPS`);
  assert.match(url.hostname, /(^|\.)ustc\.edu\.cn$/, `${label} should be an official USTC host`);
  assert.equal(url.username, '', `${label} must not embed credentials`);
  assert.equal(url.password, '', `${label} must not embed credentials`);
}

test('catalog covers every campus and sport with valid, traceable venues', () => {
  assert.equal(VENUES.length, 32);
  assert.deepEqual([...CAMPUSES], ['东区', '中区', '西区', '南区', '高新园区', '太湖路园区']);
  assert.equal(new Set(VENUES.map((venue) => venue.id)).size, VENUES.length);

  for (const venue of VENUES) {
    assert.ok(CAMPUSES.includes(venue.campus), `${venue.id}: unknown campus`);
    assert.ok(['indoor', 'outdoor'].includes(venue.facilityType), `${venue.id}: facility type`);
    assert.ok(['室内', '户外'].includes(venue.facilityTypeLabel), `${venue.id}: facility label`);
    assert.ok(venue.sports.length > 0, `${venue.id}: sports`);
    for (const sport of venue.sports) assert.ok(SPORTS.includes(sport), `${venue.id}: unknown sport ${sport}`);
    assert.ok(venue.location && venue.summary, `${venue.id}: location/summary`);
    assert.ok(venue.opening.hours && venue.opening.closedDays, `${venue.id}: opening info`);
    assert.ok(
      venue.opening.asOf === null || DATE_RE.test(venue.opening.asOf),
      `${venue.id}: opening date`
    );
    assert.ok(Object.hasOwn(RESERVATION_MODE_LABELS, venue.reservation.mode), `${venue.id}: mode`);
    assert.equal(venue.reservation.label, RESERVATION_MODE_LABELS[venue.reservation.mode]);
    assert.ok(venue.reservation.note, `${venue.id}: reservation note`);
    assert.ok(['full', 'partial'].includes(venue.coverage), `${venue.id}: coverage`);
    assert.ok(venue.sourceIds.length > 0, `${venue.id}: sourceIds`);
    for (const sourceId of venue.sourceIds) {
      assert.ok(SOURCE_MAP.has(sourceId), `${venue.id}: missing source ${sourceId}`);
    }
  }

  for (const campus of CAMPUSES) {
    assert.ok(VENUES.some((venue) => venue.campus === campus), `no venue for campus ${campus}`);
  }
  for (const sport of SPORTS) {
    assert.ok(VENUES.some((venue) => venue.sports.includes(sport)), `no venue for sport ${sport}`);
  }
});

test('all sources carry official URLs and dated publication or access metadata', () => {
  assert.equal(SOURCES.length, 15);
  assert.equal(SOURCE_MAP.size, SOURCES.length);
  for (const source of SOURCES) {
    assert.ok(source.id && source.shortTitle && source.title && source.publisher, source.id);
    assert.ok(source.note, `${source.id}: note`);
    assertOfficialUrl(source.url, `${source.id}: url`);
    if (source.documentUrl) assertOfficialUrl(source.documentUrl, `${source.id}: documentUrl`);
    assert.ok(source.publishedAt === null || DATE_RE.test(source.publishedAt), `${source.id}: publishedAt`);
    assert.ok(DATE_RE.test(source.accessedAt), `${source.id}: accessedAt`);
  }

  const rules = SOURCE_MAP.get('bwc-rules-2025');
  assert.equal(rules.publishedAt, '2025-11-20');
  assert.ok(rules.documentUrl.endsWith('.pdf'));
  assert.equal(SOURCE_MAP.get('sport-portal').url, RESERVATION_URL);
  assert.equal(SOURCE_MAP.get('bwc-personal-2025').publishedAt, '2025-07-25');
  assert.equal(SOURCE_MAP.get('ice-rink-2026').publishedAt, '2026-01-16');
  assert.equal(SOURCE_MAP.get('taihu-open-2026').publishedAt, '2026-09-01');
  assert.equal(SOURCE_MAP.get('bwc-form-2026').publishedAt, '2026-10-10');
});

test('special venue facts are represented without speculative data', () => {
  const rulesVenues = VENUES.filter((venue) => venue.sourceIds.includes('bwc-rules-2025'));
  assert.equal(rulesVenues.length, 30);

  const eastBadminton = VENUES.find((venue) => venue.id === 'east-badminton');
  assert.equal(eastBadminton.opening.hours, '08:00–22:30');
  assert.equal(eastBadminton.reservation.mode, 'required');

  const eastTableTennis = VENUES.find((venue) => venue.id === 'east-table-tennis');
  assert.match(eastTableTennis.location, /人文楼一楼/);
  assert.ok(eastTableTennis.sourceIds.includes('east-table-tennis-2026'));

  const centralComplex = VENUES.find((venue) => venue.id === 'central-complex');
  assert.deepEqual([...centralComplex.sports], ['羽毛球', '篮球', '排球']);
  assert.equal(centralComplex.opening.hours, '08:00–23:00');
  assert.ok(centralComplex.sourceIds.includes('central-badminton-2026'));

  const centralPool = VENUES.find((venue) => venue.id === 'central-pool');
  assert.equal(centralPool.opening.hours, '13:00–21:30');
  assert.equal(centralPool.opening.closedDays, '周一闭馆');
  assert.equal(centralPool.reservation.mode, 'required');

  const southGym = VENUES.find((venue) => venue.id === 'south-gym');
  assert.deepEqual([...southGym.sports], ['气排球']);
  assert.ok(southGym.sourceIds.includes('south-volleyball-2026'));

  const airDome = VENUES.find((venue) => venue.id === 'west-air-dome');
  assert.deepEqual([...airDome.sports], ['羽毛球', '冰上运动']);
  assert.equal(airDome.opening.hours, '08:00–22:30');
  for (const id of ['air-dome-move-2025', 'ice-rink-2026', 'west-badminton-2024']) {
    assert.ok(airDome.sourceIds.includes(id), `air dome should cite ${id}`);
  }
  assert.ok(airDome.tips.some((tip) => tip.includes('2025-09-20')));
  assert.ok(airDome.tips.some((tip) => tip.includes('2026-01-15')));

  const southPool = VENUES.find((venue) => venue.id === 'south-pool');
  assert.equal(southPool.coverage, 'partial');
  assert.equal(southPool.opening.hours, '暂未公开');
  assert.equal(southPool.reservation.mode, 'unlisted');
  assert.deepEqual([...southPool.sourceIds], ['tj-center-profile']);

  const taihu = VENUES.find((venue) => venue.id === 'taihu-field');
  assert.equal(taihu.coverage, 'partial');
  assert.deepEqual([...taihu.sports], ['综合运动']);
  assert.equal(taihu.opening.hours, '暂未公开');
  assert.equal(taihu.reservation.mode, 'unlisted');
  assert.ok(taihu.sourceIds.includes('taihu-media-2026'));
  assert.ok(taihu.sourceIds.includes('bwc-form-2026'));

  assert.equal(POLICY.cancelBeforeMinutes, 60);
  assert.equal(POLICY.noShowBlacklistThreshold, 2);
  assert.equal(POLICY.blacklistDays, 30);
  assert.equal(POLICY.campusCardRequired, true);
  assert.equal(CATALOG_VERSION, '2026.12.21');
  assert.equal(VERIFIED_AT, '2026-12-21');
});
