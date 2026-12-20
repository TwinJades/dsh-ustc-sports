import { readFileSync } from 'node:fs';
import { createSportsRouteHandler } from './http.mjs';
import { getCatalogMeta, searchCatalog } from './search.mjs';

const PACKAGE = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8')
);
const PACKAGE_VERSION = PACKAGE.version;

export const inject = [];

export function apply(ctx) {
  const service = Object.freeze({
    version: PACKAGE_VERSION,
    search: searchCatalog,
    meta: getCatalogMeta
  });
  ctx.provide?.('ustcSports', service);

  // Optional integration with the campus workbench. The service card is
  // registered from the client bundle; this manifest simply makes the external
  // plugin visible to the workbench's enable/disable list.
  ctx.inject(['ustcCampusExt'], (scope) => {
    const ext = scope.ustcCampusExt;
    let registration = null;
    try {
      registration = ext.registerPlugin({
        id: 'dsh-ustc-sports',
        name: '科大体育场馆',
        version: PACKAGE_VERSION,
        api: '^1',
        description: '按校区与运动项目离线检索校内体育场馆、开放时间、预约要求与官方预约入口，不代预约。',
        repository: 'https://github.com/TwinJades/dsh-ustc-sports',
        capabilities: []
      }, () => {});
    } catch {
      registration = null;
    }
    return () => {
      try {
        registration?.dispose?.();
      } catch {
        /* isolate plugin disposal failures */
      }
    };
  });

  ctx.inject(['connection'], (scope) => {
    const dispose = scope.connection.fetch.register({
      path: '/api/ustc-sports',
      methods: ['POST'],
      requestBody: 'streaming',
      fetch: createSportsRouteHandler()
    });
    return () => {
      try {
        dispose?.();
      } catch {
        /* isolate route disposal failures */
      }
    };
  });
}
