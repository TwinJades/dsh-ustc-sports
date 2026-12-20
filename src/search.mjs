import {
  CATALOG_VERSION,
  CAMPUSES,
  CAMPUS_ALIASES,
  POLICY,
  RESERVATION_URL,
  SOURCES,
  SOURCE_MAP,
  SPORTS,
  SPORT_ALIASES,
  VENUES,
  VERIFIED_AT
} from './catalog.mjs';

const MAX_QUERY_LENGTH = 100;
const MAX_FILTER_LENGTH = 30;
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 50;
const SENTINELS = new Set(['', '全部', 'all', 'any']);

function normalizeText(value) {
  return String(value ?? '').normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
}

function compact(value) {
  return normalizeText(value).replace(/\s+/g, '');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function aliasAppearsInQuery(normalizedQuery, compactQuery, alias) {
  const normalizedAlias = normalizeText(alias);
  const compactAlias = normalizedAlias.replace(/\s+/g, '');
  if (!compactAlias) return false;
  if (/^[a-z0-9 -]+$/.test(normalizedAlias)) {
    const pattern = normalizedAlias
      .split(/[\s-]+/)
      .filter(Boolean)
      .map(escapeRegExp)
      .join('[\\s-]*');
    return new RegExp(`(?:^|[^a-z0-9])${pattern}(?:$|[^a-z0-9])`, 'i').test(normalizedQuery);
  }
  return compactQuery.includes(compactAlias);
}

function resolveAlias(rawValue, canonicalList, aliases) {
  const normalized = normalizeText(rawValue);
  const compactText = normalized.replace(/\s+/g, '');
  if (SENTINELS.has(compactText)) {
    return { active: false, canonical: '', matched: true };
  }
  for (const canonical of canonicalList) {
    if (compact(canonical) === compactText) {
      return { active: true, canonical, matched: true };
    }
  }
  for (const canonical of canonicalList) {
    const names = aliases[canonical] ?? [];
    if (names.some((alias) => compact(alias) === compactText)) {
      return { active: true, canonical, matched: true };
    }
  }
  if (compactText.length >= 2) {
    for (const canonical of canonicalList) {
      const names = [canonical, ...(aliases[canonical] ?? [])];
      if (names.some((alias) => aliasAppearsInQuery(normalized, compactText, alias))) {
        return { active: true, canonical, matched: true };
      }
    }
  }
  return { active: true, canonical: normalized, matched: false };
}

function mentionedCanonicals(query, canonicalList, aliases) {
  const normalized = normalizeText(query);
  const compactQuery = normalized.replace(/\s+/g, '');
  if (!compactQuery) return [];
  return canonicalList.filter((canonical) => {
    const names = [canonical, ...(aliases[canonical] ?? [])];
    return names.some((alias) => aliasAppearsInQuery(normalized, compactQuery, alias));
  });
}

function buildIndex() {
  return VENUES.map((venue, index) => {
    const campusAliases = [...new Set([venue.campus, ...(CAMPUS_ALIASES[venue.campus] ?? [])].map(compact))];
    const sportAliases = new Set();
    for (const sport of venue.sports) {
      sportAliases.add(compact(sport));
      for (const alias of SPORT_ALIASES[sport] ?? []) sportAliases.add(compact(alias));
    }
    const resolvedSportAliases = [...sportAliases];
    const comboTerms = [];
    for (const campusAlias of campusAliases) {
      for (const sportAlias of resolvedSportAliases) {
        comboTerms.push(`${campusAlias}${sportAlias}`, `${sportAlias}${campusAlias}`);
      }
    }
    const bodyText = normalizeText([
      venue.location,
      venue.summary,
      venue.opening.hours,
      venue.opening.closedDays,
      venue.opening.lightsOut,
      venue.opening.note,
      venue.reservation.label,
      venue.reservation.note,
      ...(venue.tips ?? []),
      ...venue.sourceIds.map((id) => SOURCE_MAP.get(id)?.shortTitle ?? '')
    ].join(' '));
    const bodyCompact = bodyText.replace(/\s+/g, '');
    const nameCompact = compact(venue.name);
    const haystackCompact = [
      nameCompact,
      ...campusAliases,
      ...resolvedSportAliases,
      bodyCompact,
      ...comboTerms
    ].join(' ');
    return {
      venue,
      index,
      nameCompact,
      campusAliases,
      sportAliases: resolvedSportAliases,
      bodyCompact,
      haystackCompact
    };
  });
}

const INDEX = buildIndex();

function tokenScore(entry, token) {
  if (!token) return 0;
  let score = 0;
  if (entry.nameCompact.includes(token)) score = Math.max(score, 60);
  if (entry.sportAliases.some((alias) => alias.includes(token) || (token.length >= 2 && token.includes(alias)))) {
    score = Math.max(score, 30);
  }
  if (entry.campusAliases.some((alias) => alias.includes(token) || (token.length >= 2 && token.includes(alias)))) {
    score = Math.max(score, 20);
  }
  if (entry.bodyCompact.includes(token)) score = Math.max(score, 12);
  if (entry.haystackCompact.includes(token)) score = Math.max(score, 8);
  return score;
}

function formatOpening(opening) {
  return [opening.hours, opening.lightsOut, opening.closedDays].filter(Boolean).join(' · ');
}

function publicSource(source) {
  return { ...source };
}

function publicVenue(entry) {
  const { venue } = entry;
  const sources = venue.sourceIds
    .map((id) => SOURCE_MAP.get(id))
    .filter(Boolean)
    .map(publicSource);
  return {
    id: venue.id,
    name: venue.name,
    campus: venue.campus,
    facilityType: venue.facilityType,
    facilityTypeLabel: venue.facilityTypeLabel,
    sports: [...venue.sports],
    location: venue.location,
    summary: venue.summary,
    opening: {
      ...venue.opening,
      display: formatOpening(venue.opening)
    },
    reservation: {
      mode: venue.reservation.mode,
      label: venue.reservation.label,
      note: venue.reservation.note,
      officialUrl: RESERVATION_URL,
      handoffOnly: true
    },
    tips: [...(venue.tips ?? [])],
    coverage: venue.coverage,
    verifiedAt: VERIFIED_AT,
    sources
  };
}

function normalizeLimit(rawLimit) {
  if (!Number.isFinite(rawLimit)) return DEFAULT_LIMIT;
  return Math.min(MAX_LIMIT, Math.max(1, Math.trunc(rawLimit)));
}

export { MAX_FILTER_LENGTH, MAX_LIMIT, MAX_QUERY_LENGTH };

export function getCatalogMeta() {
  return {
    catalogVersion: CATALOG_VERSION,
    verifiedAt: VERIFIED_AT,
    venueCount: VENUES.length,
    campuses: [...CAMPUSES],
    sports: [...SPORTS],
    reservationUrl: RESERVATION_URL,
    handoffOnly: true,
    autoBooking: false,
    policy: POLICY,
    sources: SOURCES.map(publicSource)
  };
}

/**
 * Search the offline catalog. Unknown filter values return an empty result with
 * an explicit `unmatchedFilters` entry instead of throwing.
 */
export function searchCatalog(rawInput = {}) {
  const input = rawInput && typeof rawInput === 'object' && !Array.isArray(rawInput) ? rawInput : {};
  const queryText = typeof input.query === 'string' ? input.query : '';
  const campusRaw = typeof input.campus === 'string' ? input.campus : '';
  const sportRaw = typeof input.sport === 'string' ? input.sport : '';
  const query = normalizeText(queryText).slice(0, MAX_QUERY_LENGTH);

  const campusFilter = resolveAlias(campusRaw.slice(0, MAX_FILTER_LENGTH), CAMPUSES, CAMPUS_ALIASES);
  const sportFilter = resolveAlias(sportRaw.slice(0, MAX_FILTER_LENGTH), SPORTS, SPORT_ALIASES);
  const unmatchedFilters = [];
  if (campusFilter.active && !campusFilter.matched) {
    unmatchedFilters.push({ type: 'campus', value: campusRaw.trim(), allowed: [...CAMPUSES] });
  }
  if (sportFilter.active && !sportFilter.matched) {
    unmatchedFilters.push({ type: 'sport', value: sportRaw.trim(), allowed: [...SPORTS] });
  }

  const mentionedCampuses = mentionedCanonicals(query, CAMPUSES, CAMPUS_ALIASES);
  const mentionedSports = mentionedCanonicals(query, SPORTS, SPORT_ALIASES);
  const tokens = query ? query.split(' ').map(compact).filter(Boolean) : [];
  const limit = normalizeLimit(input.limit);

  const scored = [];
  for (const entry of INDEX) {
    const { venue } = entry;
    if (campusFilter.active && venue.campus !== campusFilter.canonical) continue;
    if (sportFilter.active && !venue.sports.includes(sportFilter.canonical)) continue;
    if (mentionedCampuses.length > 0 && !mentionedCampuses.includes(venue.campus)) continue;
    if (mentionedSports.length > 0 && !venue.sports.some((sport) => mentionedSports.includes(sport))) continue;

    let score = 0;
    let matched = true;
    for (const token of tokens) {
      const next = tokenScore(entry, token);
      if (next === 0) {
        matched = false;
        break;
      }
      score += next;
    }
    if (!matched) continue;
    scored.push({ entry, score });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const campusDiff = CAMPUSES.indexOf(a.entry.venue.campus) - CAMPUSES.indexOf(b.entry.venue.campus);
    if (campusDiff !== 0) return campusDiff;
    return a.entry.index - b.entry.index;
  });

  const total = scored.length;
  const items = scored.slice(0, limit).map(({ entry }) => publicVenue(entry));

  const hints = [];
  if (unmatchedFilters.length > 0) {
    for (const unmatched of unmatchedFilters) {
      hints.push(
        unmatched.type === 'campus'
          ? `未识别校区“${unmatched.value}”，可用校区：${unmatched.allowed.join('、')}。`
          : `未识别运动项目“${unmatched.value}”，可用项目：${unmatched.allowed.join('、')}。`
      );
    }
  } else if (total === 0) {
    hints.push('没有找到匹配的场馆。可尝试更换关键词，或清空校区/运动项目筛选。');
  }

  return {
    catalogVersion: CATALOG_VERSION,
    verifiedAt: VERIFIED_AT,
    query: {
      text: queryText.trim(),
      campus: campusFilter.active ? campusFilter.canonical : null,
      sport: sportFilter.active ? sportFilter.canonical : null,
      limit
    },
    mentioned: {
      campuses: mentionedCampuses,
      sports: mentionedSports
    },
    items,
    total,
    returned: items.length,
    limit,
    unmatchedFilters,
    hints,
    filters: {
      campuses: [...CAMPUSES],
      sports: [...SPORTS]
    },
    reservation: {
      officialUrl: RESERVATION_URL,
      handoffOnly: true,
      autoBooking: false,
      note: '仅提供校方官方预约入口，插件不会登录、提交或代预约。'
    },
    policy: POLICY,
    sources: SOURCES.map(publicSource),
    disclaimer: `目录离线内置，核验日期 ${VERIFIED_AT}；开放时间与预约要求主要来自校方 2025 版管理规定附表（2025-11-20），校方可能随季节或实际使用调整，请以官方预约系统与现场通知为准。`
  };
}
