import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { localSearch, searchVenues } from './client-api.mjs';
import { RESERVATION_URL, VERIFIED_AT } from './catalog.mjs';
import { ensureSportsStyles } from './styles.mjs';

const UI_REGISTRY_SYMBOL = Symbol.for('dsh-ustc-campus.ui.v1');
const ALL = '全部';
const PAGE_SIZE = 6;
const MAX_RESULTS = 50;
const OPENING_AS_OF = '2025-11-20';

const INITIAL_DATA = localSearch({ limit: MAX_RESULTS });
const CAMPUS_OPTIONS = [ALL, ...(INITIAL_DATA.filters?.campuses ?? [])];
const SPORT_OPTIONS = [ALL, ...(INITIAL_DATA.filters?.sports ?? [])];

function Badge({ kit, tone = 'neutral', children }) {
  const MdBadge = kit?.MdBadge;
  if (typeof MdBadge === 'function') return <MdBadge tone={tone}>{children}</MdBadge>;
  return <span className={`uc-badge uc-badge--${tone}`}>{children}</span>;
}

function Button({ kit, variant = 'tonal', size = 'sm', className = '', children, ...rest }) {
  const MdButton = kit?.MdButton;
  if (typeof MdButton === 'function') {
    return (
      <MdButton variant={variant} size={size} className={className} {...rest}>
        {children}
      </MdButton>
    );
  }
  const classes = [
    'uc-btn',
    `uc-btn--${variant}`,
    size === 'sm' ? 'uc-btn--sm' : '',
    className
  ].filter(Boolean).join(' ');
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

function Banner({ kit, tone = 'info', children }) {
  const MdStatusBanner = kit?.MdStatusBanner;
  if (typeof MdStatusBanner === 'function') {
    return <MdStatusBanner tone={tone}>{children}</MdStatusBanner>;
  }
  return (
    <div className={`uc-banner uc-banner--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}

function ExternalLink({ kit, href, className = '', showIcon = false, children, ...rest }) {
  const SafeLink = kit?.SafeLink;
  if (typeof SafeLink === 'function') {
    return (
      <SafeLink href={href} className={className} showIcon={showIcon} {...rest}>
        {children}
      </SafeLink>
    );
  }
  if (typeof href !== 'string' || !/^https?:\/\//.test(href)) {
    return <span className={className} {...rest}>{children}</span>;
  }
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      {showIcon ? <span aria-hidden="true"> ↗</span> : null}
    </a>
  );
}

function reservationTone(mode) {
  if (mode === 'required') return 'primary';
  if (mode === 'group_only') return 'secondary';
  if (mode === 'not_required') return 'success';
  if (mode === 'student_only') return 'tertiary';
  return 'warning';
}

function VenueCard({ venue, kit, idPrefix }) {
  const titleId = `${idPrefix}-${venue.id}-title`;
  return (
    <article className="us-venue-card" aria-labelledby={titleId}>
      <header className="us-venue-card__header">
        <h3 className="us-venue-card__title" id={titleId}>{venue.name}</h3>
        <div className="us-venue-badges">
          <Badge kit={kit} tone="neutral">{venue.campus}</Badge>
          <Badge kit={kit} tone={reservationTone(venue.reservation.mode)}>{venue.reservation.label}</Badge>
          {venue.coverage === 'partial' ? <Badge kit={kit} tone="warning">部分信息待公开</Badge> : null}
        </div>
      </header>

      <div className="us-venue-badges" aria-label="运动项目与场地类型">
        {venue.sports.map((sport) => (
          <Badge key={sport} kit={kit} tone="secondary">{sport}</Badge>
        ))}
        <Badge kit={kit} tone="neutral">{venue.facilityTypeLabel}</Badge>
      </div>

      <dl className="us-venue-meta">
        <div className="us-venue-meta__row">
          <dt className="us-venue-meta__label">开放时间</dt>
          <dd className="us-venue-meta__value">{venue.opening.display}</dd>
        </div>
        <div className="us-venue-meta__row">
          <dt className="us-venue-meta__label">地点</dt>
          <dd className="us-venue-meta__value">{venue.location}</dd>
        </div>
        <div className="us-venue-meta__row">
          <dt className="us-venue-meta__label">预约</dt>
          <dd className="us-venue-meta__value">{venue.reservation.note}</dd>
        </div>
      </dl>

      <p className="us-venue-card__summary">{venue.summary}</p>
      {venue.opening.note ? (
        <p className="us-venue-card__summary">开放备注：{venue.opening.note}</p>
      ) : null}
      {venue.tips.length > 0 ? (
        <ul className="us-venue-tips">
          {venue.tips.map((tip) => <li key={tip}>{tip}</li>)}
        </ul>
      ) : null}

      <footer className="us-venue-card__footer">
        <ExternalLink
          kit={kit}
          href={venue.reservation.officialUrl || RESERVATION_URL}
          className="uc-btn uc-btn--filled uc-btn--sm us-action-link"
          showIcon
          aria-label={`前往官方预约系统查看${venue.name}（新窗口）`}
        >
          官方预约入口
        </ExternalLink>
        <div className="us-venue-sources">
          来源：
          {venue.sources.map((source, index) => (
            <React.Fragment key={source.id}>
              {index > 0 ? ' · ' : null}
              <ExternalLink
                kit={kit}
                href={source.url}
                showIcon={false}
                aria-label={`${source.title}（${source.publishedAt ?? `访问日期 ${source.accessedAt}`}）`}
              >
                {source.shortTitle}（{source.publishedAt ?? source.accessedAt}）
              </ExternalLink>
            </React.Fragment>
          ))}
        </div>
      </footer>
    </article>
  );
}

export function SportsCard({ active = true, kit }) {
  const idPrefix = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [query, setQuery] = useState('');
  const [campus, setCampus] = useState(ALL);
  const [sport, setSport] = useState(ALL);
  const [data, setData] = useState(INITIAL_DATA);
  const [offlineFallback, setOfflineFallback] = useState(false);
  const [error, setError] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [searchNonce, setSearchNonce] = useState(0);
  const seqRef = useRef(0);
  const ctrlRef = useRef(null);
  const immediateRef = useRef(false);
  const firstRunRef = useRef(true);
  const styleCleanupRef = useRef(null);

  useEffect(() => {
    styleCleanupRef.current?.();
    styleCleanupRef.current = ensureSportsStyles();
    return () => {
      styleCleanupRef.current?.();
      styleCleanupRef.current = null;
    };
  }, []);

  useEffect(() => () => {
    seqRef.current += 1;
    ctrlRef.current?.abort();
  }, []);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, campus, sport]);

  useEffect(() => {
    if (!active) return undefined;
    const seq = ++seqRef.current;
    ctrlRef.current?.abort();
    const controller = new AbortController();
    ctrlRef.current = controller;
    const filters = {
      query: query.trim(),
      campus: campus === ALL ? '' : campus,
      sport: sport === ALL ? '' : sport,
      limit: MAX_RESULTS
    };
    const immediate = firstRunRef.current || immediateRef.current;
    firstRunRef.current = false;
    immediateRef.current = false;

    const timer = setTimeout(async () => {
      try {
        const result = await searchVenues(filters, { signal: controller.signal });
        if (controller.signal.aborted || seq !== seqRef.current) return;
        setData(result.data);
        setOfflineFallback(result.offlineFallback);
        setError('');
      } catch (err) {
        if (controller.signal.aborted || seq !== seqRef.current || err?.name === 'AbortError') return;
        try {
          setData(localSearch(filters));
          setOfflineFallback(true);
          setError('');
        } catch {
          setError('读取体育场馆目录失败，请稍后重试。');
        }
      }
    }, immediate ? 0 : 120);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [active, query, campus, sport, searchNonce]);

  const applyNow = useCallback(() => {
    immediateRef.current = true;
    setVisibleCount(PAGE_SIZE);
    setSearchNonce((value) => value + 1);
  }, []);

  const reset = useCallback(() => {
    immediateRef.current = true;
    setQuery('');
    setCampus(ALL);
    setSport(ALL);
    setVisibleCount(PAGE_SIZE);
    setSearchNonce((value) => value + 1);
  }, []);

  const hasFilters = query.trim() !== '' || campus !== ALL || sport !== ALL;
  const visibleItems = useMemo(
    () => data.items.slice(0, visibleCount),
    [data.items, visibleCount]
  );
  const remaining = Math.max(0, data.items.length - visibleItems.length);
  const total = data.total;

  return (
    <section className="uc-surface-card us-sports-card" aria-labelledby={`${idPrefix}-heading`}>
      <div className="us-sports-card__head">
        <div className="us-sports-card__heading">
          <h2 className="uc-section-title" id={`${idPrefix}-heading`}>体育场馆</h2>
          <p className="us-sports-card__subtitle">
            按校区与运动项目检索开放时间、预约要求；只提供校方官方预约入口，不代预约。
          </p>
        </div>
        <div className="us-venue-badges">
          <Badge kit={kit} tone="primary">目录 {data.catalogVersion ?? VERIFIED_AT}</Badge>
          {offlineFallback ? (
            <Badge kit={kit} tone="warning">内置离线目录</Badge>
          ) : (
            <Badge kit={kit} tone="success">已连接本机服务</Badge>
          )}
        </div>
      </div>

      <div className="us-sports-policy-strip">
        <span>开放信息依据校方 2025 版场馆管理规定（2025-11-20），可能随季节调整；最新安排以官方系统为准。</span>
        <span>预约请前往校方系统，本插件不会登录或提交预约。</span>
      </div>

      <search aria-label="筛选体育场馆">
        <div className="us-sports-filter-grid">
          <div className="uc-field">
            <label className="uc-field-label" htmlFor={`${idPrefix}-query`}>搜索场馆或运动</label>
            <input
              id={`${idPrefix}-query`}
              name="query"
              type="search"
              className="uc-input us-sports-query-input"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  applyNow();
                }
              }}
              placeholder="例如：中区 羽毛球、游泳、周一闭馆"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              maxLength={100}
              enterKeyHint="search"
            />
          </div>
          <div className="uc-field">
            <label className="uc-field-label" htmlFor={`${idPrefix}-campus`}>校区</label>
            <select
              id={`${idPrefix}-campus`}
              name="campus"
              className="uc-select"
              value={campus}
              onChange={(event) => setCampus(event.target.value)}
            >
              {CAMPUS_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="uc-field">
            <label className="uc-field-label" htmlFor={`${idPrefix}-sport`}>运动项目</label>
            <select
              id={`${idPrefix}-sport`}
              name="sport"
              className="uc-select"
              value={sport}
              onChange={(event) => setSport(event.target.value)}
            >
              {SPORT_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="us-sports-filter-actions">
            <Button kit={kit} variant="filled" size="md" onClick={applyNow}>查询</Button>
            <Button kit={kit} variant="text" size="md" onClick={reset} disabled={!hasFilters}>重置</Button>
          </div>
        </div>
      </search>

      {offlineFallback ? (
        <Banner kit={kit} tone="info">
          本机接口暂不可用，已使用内置离线目录；检索与官方预约入口仍可用。
        </Banner>
      ) : null}
      {error ? <Banner kit={kit} tone="error">{error}</Banner> : null}

      <div className="us-sports-result-row">
        <p className="us-sports-result-count" role="status" aria-live="polite" aria-atomic="true">
          {total === 0 ? '没有找到匹配的场馆' : `找到 ${total} 个场馆`}
        </p>
        <span className="us-sports-result-meta">
          开放信息截至 {OPENING_AS_OF} · 目录核验 {data.verifiedAt ?? VERIFIED_AT}
        </span>
      </div>

      {total > 0 ? (
        <>
          <div className="us-sports-venue-grid">
            {visibleItems.map((venue) => (
              <VenueCard key={venue.id} venue={venue} kit={kit} idPrefix={idPrefix} />
            ))}
          </div>
          {remaining > 0 ? (
            <div className="us-sports-toolbar">
              <Button
                kit={kit}
                variant="tonal"
                size="sm"
                className="us-sports-more"
                onClick={() => setVisibleCount((count) => Math.min(data.items.length, count + PAGE_SIZE))}
              >
                显示更多（还有 {remaining} 个）
              </Button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="us-sports-empty">
          <p>没有找到匹配的场馆。可尝试更换关键词，或清空校区与运动项目筛选。</p>
          {Array.isArray(data.hints) && data.hints.length > 0 ? (
            <p>{data.hints.join(' ')}</p>
          ) : null}
          <div className="us-sports-toolbar">
            <Button kit={kit} variant="tonal" size="sm" onClick={reset}>清空筛选</Button>
          </div>
        </div>
      )}

      <footer className="us-sports-footer">
        <p>
          开放时间与预约要求主要依据校方《体育活动场馆预约及使用管理规定（2025 版）》附表（2025-11-20）。
          校方注明开放时间会结合季节及实际使用调整；本目录为离线快照（核验日期 {data.verifiedAt ?? VERIFIED_AT}），不代表实时余位。
        </p>
        <p>
          校方个人预约渠道：体育运动预约管理系统（统一身份认证）、微信公众号“中国科大保卫与校园管理处”→“体育场馆预约”、
          “中国科大体育运动预约管理小程序”。需预约的场次请提前预约；个人预约后须本人刷校园一卡通入场，
          不能按时到场请提前 1 小时取消。具体规则以校方最新通知为准。
        </p>
        <details className="us-sports-details">
          <summary>查看数据来源与日期（{data.sources?.length ?? 0} 项）</summary>
          <ul className="us-sports-source-list">
            {(data.sources ?? []).map((source) => (
              <li key={source.id}>
                <ExternalLink kit={kit} href={source.url} showIcon={false}>
                  {source.title}
                </ExternalLink>
                <span>
                  · {source.publisher} · {source.publishedAt ? `发布 ${source.publishedAt}` : `访问 ${source.accessedAt}`}
                </span>
                {source.documentUrl ? (
                  <ExternalLink kit={kit} href={source.documentUrl} showIcon={false}>
                    附件
                  </ExternalLink>
                ) : null}
              </li>
            ))}
          </ul>
        </details>
      </footer>
    </section>
  );
}

function tryMount() {
  const ui = globalThis[UI_REGISTRY_SYMBOL];
  if (!ui || typeof ui.registerServiceCard !== 'function') return null;
  return ui.registerServiceCard({
    id: 'dsh-ustc-sports',
    pluginId: 'dsh-ustc-sports',
    title: '体育场馆',
    area: 'main',
    order: 58,
    Component: SportsCard
  });
}

export const inject = [];

export function apply(ctx) {
  ctx.effect(() => {
    let disposeCard = null;
    let timer = null;
    let attempts = 0;

    const mount = () => {
      disposeCard = tryMount();
      return Boolean(disposeCard);
    };

    if (!mount()) {
      timer = setInterval(() => {
        attempts += 1;
        if (mount() || attempts >= 300) {
          clearInterval(timer);
          timer = null;
        }
      }, 100);
      timer.unref?.();
    }

    return () => {
      clearInterval(timer);
      try {
        disposeCard?.();
      } catch {
        /* ignore UI cleanup failures */
      }
    };
  });
}
