import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import {
  MAX_FILTER_LENGTH,
  MAX_LIMIT,
  MAX_QUERY_LENGTH,
  searchCatalog
} from './search.mjs';

const SERVER_VERSION = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8')
).version;

export const TOOL_NAME = 'ustc_sports_search';

function textResult(data) {
  return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
}

export function registerTools(server) {
  server.registerTool(
    TOOL_NAME,
    {
      title: '中国科大体育场馆检索',
      description:
        '离线检索中国科大各校区体育场馆的开放时间、预约要求与官方预约入口（只提供入口，不代预约）。\n'
        + '可按校区、运动项目或关键词筛选，返回场馆位置、开放/闭馆信息、预约方式、数据来源与日期。'
        + '目录核验日期 2026-12-21，主要依据校方 2025 版场馆管理规定附表；最新安排以官方预约系统和现场通知为准。',
      inputSchema: {
        query: z.string().max(MAX_QUERY_LENGTH).optional()
          .describe('关键词，可搜索场馆名、运动项目、校区或开放/预约条件，例如“中区 羽毛球”“周一闭馆”'),
        campus: z.string().max(MAX_FILTER_LENGTH).optional()
          .describe('校区：东区、中区、西区、南区、高新园区、太湖路园区（也接受“东校区”“高新区”等别名）'),
        sport: z.string().max(MAX_FILTER_LENGTH).optional()
          .describe('运动项目：羽毛球、篮球、足球、网球、乒乓球、游泳、健身、田径/跑步、气排球、排球、台球、门球、体操/舞蹈、冰上运动、综合运动'),
        limit: z.number().int().min(1).max(MAX_LIMIT).optional()
          .describe('返回条数（1–50，默认 50）')
      },
      annotations: { readOnlyHint: true, openWorldHint: false, idempotentHint: true }
    },
    async ({ query, campus, sport, limit }) => {
      const result = searchCatalog({ query, campus, sport, limit });
      return textResult({ timezone: 'Asia/Shanghai', ...result });
    }
  );
}

export async function startServer() {
  const server = new McpServer({ name: 'ustc_sports', version: SERVER_VERSION });
  registerTools(server);
  await server.connect(new StdioServerTransport());
  return server;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  startServer().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
