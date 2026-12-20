import assert from 'node:assert/strict';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { startPreviewServer } from './preview.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const ARTIFACTS = resolve(ROOT, '.artifacts');
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);

const executablePath = CHROME_CANDIDATES.find((candidate) => existsSync(candidate));
if (!executablePath) {
  console.error('No Chrome/Edge executable found. Set CHROME_PATH to run the UI proof.');
  process.exit(1);
}

mkdirSync(ARTIFACTS, { recursive: true });
const screenshots = [];
const checks = [];
const pass = (name) => checks.push({ name, ok: true });
const waitCount = async (page, count) => {
  await page.waitForFunction(
    (expected) => document.querySelector('.us-sports-result-count')?.textContent?.includes(`找到 ${expected} 个场馆`),
    count,
    { timeout: 5000 }
  );
};
const cardTitles = (page) => page.locator('.us-venue-card__title').allTextContents();

const preview = await startPreviewServer({ port: 0 });
const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: [
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-component-update',
    '--disable-sync',
    '--disable-extensions',
    '--disable-features=Translate,OptimizationHints,MediaRouter'
  ]
});

const consoleErrors = [];
const trackErrors = (page, label, { allowNetworkErrors = false } = {}) => {
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    if (allowNetworkErrors && /Failed to load resource|ERR_FAILED/.test(message.text())) return;
    consoleErrors.push(`${label}:console:${message.text()}`);
  });
  page.on('pageerror', (error) => {
    consoleErrors.push(`${label}:pageerror:${String(error)}`);
  });
};

try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 1000 },
    locale: 'zh-CN',
    timezoneId: 'Asia/Shanghai',
    colorScheme: 'light'
  });
  const page = await context.newPage();
  trackErrors(page, 'main');

  await page.goto(preview.url, { waitUntil: 'networkidle' });
  await waitCount(page, 32);
  assert.equal(await page.locator('article.us-venue-card').count(), 6);
  assert.deepEqual((await cardTitles(page)).slice(0, 2), ['东区田径场（塑胶跑道）', '东区网球场']);
  assert.equal(await page.getByText('已连接本机服务').count(), 1);
  pass('initial render shows 32 total venues, first page of 6 cards and API-connected badge');

  const action = page.locator('.us-venue-card .us-action-link').first();
  const actionAttrs = await action.evaluate((element) => ({
    href: element.getAttribute('href'),
    target: element.getAttribute('target'),
    rel: element.getAttribute('rel')
  }));
  assert.equal(actionAttrs.href, 'https://sport.ustc.edu.cn/');
  assert.equal(actionAttrs.target, '_blank');
  assert.equal(actionAttrs.rel, 'noopener noreferrer');
  assert.equal(await action.textContent().then((text) => text.includes('官方预约入口')), true);
  pass('official reservation handoff link targets the USTC portal in a new tab with noopener noreferrer');

  await page.screenshot({ path: join(ARTIFACTS, 'ui-proof-desktop.png'), fullPage: true });
  screenshots.push('ui-proof-desktop.png');

  await page.getByRole('button', { name: /显示更多/ }).click();
  await page.waitForFunction(() => document.querySelectorAll('.us-venue-card').length === 12);
  assert.match(await page.getByRole('button', { name: /显示更多/ }).textContent(), /还有 20 个/);
  pass('show-more paginates the bundled catalog in place');

  await page.locator('select[name="campus"]').selectOption('中区');
  await page.locator('select[name="sport"]').selectOption('羽毛球');
  await waitCount(page, 1);
  assert.deepEqual(await cardTitles(page), ['中区综合馆']);
  const filteredCard = page.locator('article.us-venue-card').first();
  const filteredText = await filteredCard.innerText();
  assert.match(filteredText, /08:00–23:00 · 不闭馆/);
  assert.match(filteredText, /需要预约/);
  assert.match(filteredText, /中区羽毛球赛（2026-11-25）/);
  assert.match(filteredText, /官方预约入口/);
  pass('campus + sport filters query the API and render opening, reservation and dated source');

  await page.getByRole('button', { name: '重置' }).click();
  await waitCount(page, 32);

  await page.locator('input[name="query"]').fill('游泳');
  await page.locator('input[name="query"]').press('Enter');
  await waitCount(page, 2);
  assert.deepEqual((await cardTitles(page)).sort(), ['中区游泳馆', '南区室外游泳池'].sort());
  const poolCard = page.locator('article.us-venue-card', { hasText: '南区室外游泳池' });
  assert.match(await poolCard.innerText(), /部分信息待公开/);
  assert.match(await poolCard.innerText(), /暂未公开/);
  assert.equal(await poolCard.locator('.us-action-link').getAttribute('href'), 'https://sport.ustc.edu.cn/');
  await page.screenshot({ path: join(ARTIFACTS, 'ui-proof-filtered.png'), fullPage: true });
  screenshots.push('ui-proof-filtered.png');
  pass('keyword search shows both pools and honest partial-information badge on the south outdoor pool');

  await page.locator('input[name="query"]').fill('高尔夫');
  await page.locator('input[name="query"]').press('Enter');
  await page.waitForFunction(() => document.querySelector('.us-sports-result-count')?.textContent?.includes('没有找到匹配的场馆'));
  assert.equal(await page.locator('.us-sports-empty').count(), 1);
  assert.match(await page.locator('.us-sports-empty').innerText(), /没有找到匹配的场馆/);
  await page.getByRole('button', { name: '清空筛选' }).click();
  await waitCount(page, 32);
  pass('no-result state is accessible and can reset filters');

  const offlinePage = await context.newPage();
  trackErrors(offlinePage, 'offline', { allowNetworkErrors: true });
  await offlinePage.route('**/api/ustc-sports', (route) => route.abort());
  await offlinePage.goto(preview.url, { waitUntil: 'networkidle' });
  await waitCount(offlinePage, 32);
  assert.equal(await offlinePage.getByText('内置离线目录', { exact: true }).count(), 1);
  assert.match(await offlinePage.locator('.uc-banner--info').innerText(), /本机接口暂不可用，已使用内置离线目录/);
  await offlinePage.locator('input[name="query"]').fill('周一闭馆');
  await offlinePage.getByRole('button', { name: '查询' }).click();
  await waitCount(offlinePage, 2);
  assert.deepEqual((await cardTitles(offlinePage)).sort(), ['东区师活文体中心健身房', '中区游泳馆'].sort());
  await offlinePage.close();
  pass('API failure gracefully falls back to the bundled catalog and search still works');

  const noKitPage = await context.newPage();
  trackErrors(noKitPage, 'no-kit');
  await noKitPage.goto(`${preview.url}?kit=0`, { waitUntil: 'networkidle' });
  await waitCount(noKitPage, 32);
  assert.equal(await noKitPage.evaluate(() => window.__preview?.withKit), false);
  assert.equal(await noKitPage.locator('.kit-badge').count(), 0);
  assert.equal(await noKitPage.locator('.uc-badge').count() > 0, true);
  await noKitPage.locator('input[name="query"]').fill('中区羽毛球');
  await noKitPage.getByRole('button', { name: '查询' }).click();
  await waitCount(noKitPage, 1);
  assert.deepEqual(await cardTitles(noKitPage), ['中区综合馆']);
  await noKitPage.close();
  pass('missing host kit falls back to native HTML controls and still works');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(150);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 1, `mobile horizontal overflow: ${overflow}px`);
  const stackedLayout = await page.evaluate(() => {
    const query = document.querySelector('input[name="query"]').getBoundingClientRect();
    const campus = document.querySelector('select[name="campus"]').getBoundingClientRect();
    const card = document.querySelector('article.us-venue-card').getBoundingClientRect();
    return { queryBottom: query.bottom, campusTop: campus.top, cardRight: card.right, viewport: window.innerWidth };
  });
  assert.ok(stackedLayout.campusTop >= stackedLayout.queryBottom, 'filters should stack on mobile');
  assert.ok(stackedLayout.cardRight <= stackedLayout.viewport, 'cards should fit mobile viewport');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: join(ARTIFACTS, 'ui-proof-mobile.png'), fullPage: false });
  screenshots.push('ui-proof-mobile.png');
  pass('390px mobile layout stacks filters and has no horizontal overflow');

  await page.setViewportSize({ width: 1280, height: 1000 });
  const lightBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.waitForTimeout(100);
  const darkBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  assert.notEqual(lightBackground, darkBackground);
  pass('dark color scheme tokens switch correctly');

  assert.deepEqual(consoleErrors, [], `browser console errors: ${consoleErrors.join(' | ')}`);
  pass('no browser console errors or page errors');

  console.log(JSON.stringify({
    ok: true,
    browser: executablePath,
    preview: preview.url,
    checks,
    screenshots: screenshots.map((name) => join(ARTIFACTS, name))
  }, null, 2));
} catch (error) {
  console.error('UI proof failed:', error);
  if (consoleErrors.length > 0) console.error('Console errors:', consoleErrors);
  process.exitCode = 1;
} finally {
  await browser.close().catch(() => {});
  await preview.close().catch(() => {});
}
