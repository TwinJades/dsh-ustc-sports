const STYLE_ID = 'uc-sports-styles';

const SPORTS_CSS = `
.us-sports-card {
  inline-size: 100%;
  max-inline-size: 1040px;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-inline-size: 0;
}

.us-sports-card__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px 12px;
}

.us-sports-card__heading {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-inline-size: 0;
}

.us-sports-card__subtitle {
  margin: 0;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.5;
}

.us-sports-policy-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  padding: 10px 12px;
  border-radius: var(--md-sys-shape-corner-medium);
  background: var(--md-sys-color-surface-container-low);
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.5;
}

.us-sports-filter-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(148px, 190px) minmax(148px, 190px) auto;
  gap: 10px;
  align-items: end;
}

.us-sports-filter-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  min-block-size: 40px;
}

.us-sports-card .uc-input,
.us-sports-card .uc-select {
  min-block-size: 40px;
}

.us-sports-card .us-sports-query-input {
  min-inline-size: 0;
}

.us-sports-result-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.us-sports-result-count {
  margin: 0;
  color: var(--md-sys-color-on-surface);
  font-size: var(--md-sys-typescale-label-large-size);
  font-weight: 600;
}

.us-sports-result-meta {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-label-small-size);
}

.us-sports-venue-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 12px;
  align-items: start;
}

.us-venue-card {
  container-type: inline-size;
  display: grid;
  gap: 10px;
  align-content: start;
  min-inline-size: 0;
  padding: 14px 16px;
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-medium);
  background: var(--md-sys-color-surface-container-lowest);
  color: var(--md-sys-color-on-surface);
}

.us-venue-card__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.us-venue-card__title {
  margin: 0;
  font-family: var(--md-ref-typeface-brand);
  font-size: var(--md-sys-typescale-title-medium-size);
  line-height: 1.35;
  font-weight: 600;
  color: var(--md-sys-color-on-surface);
  overflow-wrap: anywhere;
}

.us-venue-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.us-venue-meta {
  display: grid;
  gap: 7px;
  margin: 0;
}

.us-venue-meta__row {
  display: grid;
  grid-template-columns: 4.5em minmax(0, 1fr);
  gap: 8px;
  align-items: start;
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.5;
}

.us-venue-meta__label {
  color: var(--md-sys-color-on-surface-variant);
  font-weight: 500;
}

.us-venue-meta__value {
  color: var(--md-sys-color-on-surface);
  overflow-wrap: anywhere;
}

.us-venue-card__summary {
  margin: 0;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.6;
}

.us-venue-tips {
  margin: 0;
  padding-inline-start: 18px;
  display: grid;
  gap: 4px;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.55;
}

.us-venue-card__footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-block-start: 8px;
  border-block-start: 1px solid var(--md-sys-color-outline-variant);
}

@container (min-width: 420px) {
  .us-venue-card__footer {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
  }
}

.us-action-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-block-size: 36px;
  text-decoration: none;
  white-space: nowrap;
}

.us-venue-sources {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-label-small-size);
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.us-venue-sources a {
  color: var(--md-sys-color-primary);
  text-underline-offset: 2px;
}

.us-sports-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.us-sports-more {
  justify-self: start;
}

.us-sports-empty {
  display: grid;
  gap: 8px;
  padding: 16px;
  border: 1px dashed var(--md-sys-color-outline);
  border-radius: var(--md-sys-shape-corner-medium);
  color: var(--md-sys-color-on-surface);
}

.us-sports-empty p {
  margin: 0;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.55;
}

.us-sports-footer {
  display: grid;
  gap: 8px;
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--md-sys-typescale-body-small-size);
  line-height: 1.55;
}

.us-sports-footer p {
  margin: 0;
}

.us-sports-details {
  padding: 8px 12px;
  border-radius: var(--md-sys-shape-corner-small);
  background: var(--md-sys-color-surface-container-low);
}

.us-sports-details summary {
  display: flex;
  align-items: center;
  min-block-size: 24px;
  cursor: pointer;
  color: var(--md-sys-color-on-surface);
  font-weight: 600;
}

.us-sports-source-list {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: grid;
  gap: 6px;
}

.us-sports-source-list li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
}

.us-sports-source-list a {
  color: var(--md-sys-color-primary);
  overflow-wrap: anywhere;
}

.us-sports-card :where(a, button, input, select, summary):focus-visible {
  outline: 2px solid var(--md-sys-color-primary);
  outline-offset: 2px;
}

.us-sports-card .uc-btn,
.us-sports-card .uc-input,
.us-sports-card .uc-select {
  min-block-size: 36px;
}

@media (max-width: 760px) {
  .us-sports-filter-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .us-sports-filter-actions {
    justify-content: flex-start;
  }
}

@media (pointer: coarse) {
  .us-sports-card .uc-btn,
  .us-sports-card .uc-input,
  .us-sports-card .uc-select,
  .us-action-link,
  .us-sports-details summary {
    min-block-size: 44px;
  }
}
`;

export function ensureSportsStyles() {
  if (typeof document === 'undefined' || !document.head) return () => {};
  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.head.append(style);
  }
  if (style.textContent !== SPORTS_CSS) style.textContent = SPORTS_CSS;
  return () => {
    const el = document.getElementById(STYLE_ID);
    if (el) el.remove();
  };
}
