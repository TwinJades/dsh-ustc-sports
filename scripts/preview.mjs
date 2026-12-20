import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { createSportsRouteHandler } from '../src/http.mjs';

const SCRIPTS_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(SCRIPTS_DIR);
const API_HANDLER = createSportsRouteHandler();

const PREVIEW_HTML = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>科大体育场馆 · 界面预览</title>
    <link rel="icon" href="data:," />
    <link rel="stylesheet" href="/preview/preview.css" />
  </head>
  <body>
    <div class="preview-shell">
      <header class="preview-header">
        <p class="preview-kicker">科大校园工作台 · 校务页服务卡片（隔离本地预览）</p>
        <h1>体育场馆</h1>
        <p>此页加载真实构建产物 <code>lib/client.js</code>，并通过真实 <code>/api/ustc-sports</code> 路由查询离线目录；不访问校方预约系统或任何登录态。</p>
      </header>
      <main id="app"></main>
    </div>
    <script>
      window.__ModuleLoader__ = {
        load(entry) { window.__sportsModule = entry; }
      };
    </script>
    <script src="/preview/vendor.js"></script>
    <script src="/lib/client.js"></script>
    <script src="/preview/mount.js"></script>
  </body>
</html>
`;

async function buildVendor() {
  const result = await build({
    stdin: {
      contents: [
        "import React from 'react';",
        "import { createRoot } from 'react-dom/client';",
        'window.React = React;',
        'window.ReactDOMClient = { createRoot };'
      ].join('\n'),
      resolveDir: ROOT,
      loader: 'js'
    },
    bundle: true,
    write: false,
    platform: 'browser',
    format: 'iife',
    target: 'chrome130'
  });
  return result.outputFiles[0].text;
}

function send(res, status, headers, body) {
  res.writeHead(status, {
    'cache-control': 'no-store',
    ...headers
  });
  res.end(body);
}

async function readRequestBody(req, maxBytes = 256 * 1024) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > maxBytes) throw new Error('request too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export async function startPreviewServer({ port = 0, host = '127.0.0.1' } = {}) {
  const vendor = await buildVendor();

  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
      if (req.method === 'POST' && url.pathname === '/api/ustc-sports') {
        const body = await readRequestBody(req);
        const request = new Request(`http://${req.headers.host ?? 'localhost'}${url.pathname}`, {
          method: 'POST',
          headers: { 'content-type': req.headers['content-type'] ?? '' },
          body
        });
        const response = await API_HANDLER(request);
        const responseBody = Buffer.from(await response.arrayBuffer());
        const headers = Object.fromEntries(response.headers.entries());
        send(res, response.status, headers, responseBody);
        return;
      }

      if (req.method !== 'GET' && req.method !== 'HEAD') {
        send(res, 405, { 'content-type': 'text/plain; charset=utf-8' }, 'Method Not Allowed');
        return;
      }

      if (url.pathname === '/' || url.pathname === '/index.html') {
        send(res, 200, { 'content-type': 'text/html; charset=utf-8' }, PREVIEW_HTML);
        return;
      }

      if (url.pathname === '/preview/vendor.js') {
        send(res, 200, { 'content-type': 'text/javascript; charset=utf-8' }, vendor);
        return;
      }

      const staticFiles = new Map([
        ['/preview/preview.css', [resolve(SCRIPTS_DIR, 'preview.css'), 'text/css; charset=utf-8']],
        ['/preview/mount.js', [resolve(SCRIPTS_DIR, 'preview-mount.js'), 'text/javascript; charset=utf-8']],
        ['/lib/client.js', [resolve(ROOT, 'lib', 'client.js'), 'text/javascript; charset=utf-8']]
      ]);
      const entry = staticFiles.get(url.pathname);
      if (entry) {
        const [filePath, contentType] = entry;
        const info = await stat(filePath);
        if (!info.isFile()) throw new Error('not a file');
        const content = await readFile(filePath);
        send(res, 200, { 'content-type': contentType }, content);
        return;
      }

      send(res, 404, { 'content-type': 'text/plain; charset=utf-8' }, 'Not Found');
    } catch (error) {
      const message = error?.message === 'request too large' ? '请求太大' : '预览服务异常';
      send(res, error?.message === 'request too large' ? 400 : 500, { 'content-type': 'text/plain; charset=utf-8' }, message);
    }
  });

  await new Promise((resolvePromise, rejectPromise) => {
    server.once('error', rejectPromise);
    server.listen(port, host, resolvePromise);
  });
  const address = server.address();
  const actualPort = typeof address === 'object' && address ? address.port : port;
  return {
    url: `http://${host}:${actualPort}/`,
    port: actualPort,
    server,
    close: () => new Promise((resolvePromise) => server.close(() => resolvePromise()))
  };
}

const isMain = process.argv[1]
  && resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase();

if (isMain) {
  const port = Number(process.env.PORT || 4173);
  const preview = await startPreviewServer({ port });
  console.log(`Preview server: ${preview.url}`);
  console.log(`No-kit fallback preview: ${preview.url}?kit=0`);
}
