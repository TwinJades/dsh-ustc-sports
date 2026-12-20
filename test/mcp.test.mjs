import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { apply as applyMcpHost, buildMcpRegistration } from '../src/mcp-host.mjs';
import { TOOL_NAME } from '../src/mcp.mjs';
import { RESERVATION_URL } from '../src/catalog.mjs';

test('mcp-host registers a standalone on-demand stdio server and disposes cleanly', () => {
  const registration = buildMcpRegistration();
  assert.equal(registration.transport, 'stdio');
  assert.equal(registration.toolLoading, 'on-demand');
  assert.equal(typeof registration.command, 'string');
  assert.ok(registration.args.length === 1);
  assert.ok(registration.args[0].endsWith(join('src', 'mcp.mjs')));
  assert.ok(existsSync(registration.args[0]));
  assert.ok(registration.cwd.endsWith('dsh-ustc-sports'));

  const registrations = [];
  const cleanups = [];
  let disposed = false;
  applyMcpHost({
    mcpManager: {
      register(name, entry) {
        registrations.push({ name, entry });
        return { dispose() { disposed = true; } };
      }
    },
    effect(fn) {
      const cleanup = fn();
      if (typeof cleanup === 'function') cleanups.push(cleanup);
    }
  });

  assert.equal(registrations.length, 1);
  assert.equal(registrations[0].name, 'ustc_sports');
  assert.equal(registrations[0].entry.transport, 'stdio');
  assert.equal(registrations[0].entry.toolLoading, 'on-demand');
  assert.equal(registrations[0].entry.args[0], registration.args[0]);
  for (const cleanup of cleanups) cleanup();
  assert.equal(disposed, true);
});

test('standalone MCP server exposes only the sports search tool over stdio', async (t) => {
  const registration = buildMcpRegistration();
  const transport = new StdioClientTransport({
    command: registration.command,
    args: registration.args,
    cwd: registration.cwd,
    env: { ...process.env, ...registration.env },
    stderr: 'pipe'
  });
  const client = new Client({ name: 'dsh-ustc-sports-test', version: '0.1.0' });
  await client.connect(transport);
  t.after(() => client.close());

  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((tool) => tool.name), [TOOL_NAME]);
  const tool = tools[0];
  assert.equal(tool.annotations?.readOnlyHint, true);
  assert.equal(tool.annotations?.openWorldHint, false);
  assert.equal(tool.annotations?.idempotentHint, true);
  const firstLine = tool.description.split('\n')[0];
  assert.match(firstLine, /离线检索/);
  assert.match(firstLine, /不代预约/);
  assert.deepEqual(Object.keys(tool.inputSchema.properties).sort(), ['campus', 'limit', 'query', 'sport']);

  const byFilter = await client.callTool({
    name: TOOL_NAME,
    arguments: { campus: '中区', sport: '羽毛球' }
  });
  assert.equal(byFilter.isError, undefined);
  const filterPayload = JSON.parse(byFilter.content[0].text);
  assert.equal(filterPayload.timezone, 'Asia/Shanghai');
  assert.equal(filterPayload.total, 1);
  assert.equal(filterPayload.items[0].id, 'central-complex');
  assert.equal(filterPayload.items[0].reservation.officialUrl, RESERVATION_URL);
  assert.equal(filterPayload.items[0].reservation.handoffOnly, true);
  assert.equal(filterPayload.reservation.autoBooking, false);
  assert.ok(filterPayload.sources.length === 15);
  assert.ok(filterPayload.items[0].sources.some((source) => source.id === 'central-badminton-2026'));

  const byAlias = await client.callTool({
    name: TOOL_NAME,
    arguments: { campus: '高新区', sport: 'badminton' }
  });
  const aliasPayload = JSON.parse(byAlias.content[0].text);
  assert.equal(aliasPayload.total, 1);
  assert.equal(aliasPayload.items[0].id, 'hightech-badminton');

  const byKeyword = await client.callTool({
    name: TOOL_NAME,
    arguments: { query: '周一闭馆' }
  });
  const keywordPayload = JSON.parse(byKeyword.content[0].text);
  assert.deepEqual(keywordPayload.items.map((item) => item.id), ['east-gym', 'central-pool']);

  const empty = await client.callTool({
    name: TOOL_NAME,
    arguments: { query: '高尔夫' }
  });
  const emptyPayload = JSON.parse(empty.content[0].text);
  assert.equal(emptyPayload.total, 0);
  assert.match(emptyPayload.hints[0], /没有找到匹配的场馆/);

  const unknownCampus = await client.callTool({
    name: TOOL_NAME,
    arguments: { campus: '苏州' }
  });
  const unknownPayload = JSON.parse(unknownCampus.content[0].text);
  assert.equal(unknownPayload.total, 0);
  assert.equal(unknownPayload.unmatchedFilters[0].type, 'campus');
});
