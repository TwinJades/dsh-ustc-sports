import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = dirname(SCRIPT_DIR);
const SERVER_SCRIPT = join(SCRIPT_DIR, 'mcp.mjs');

function nodeRuntime() {
  if (process.versions.electron) {
    const resources = process.resourcesPath;
    if (typeof resources === 'string' && resources) {
      const bundled = join(
        resources,
        'runtime',
        'primary-runtime',
        'dependencies',
        'node',
        'bin',
        process.platform === 'win32' ? 'node.exe' : 'node'
      );
      if (existsSync(bundled)) return { command: bundled, env: {} };
    }
    return { command: process.execPath, env: { ELECTRON_RUN_AS_NODE: '1' } };
  }
  return { command: process.execPath, env: {} };
}

export function buildMcpRegistration() {
  const runtime = nodeRuntime();
  return {
    transport: 'stdio',
    toolLoading: 'on-demand',
    command: runtime.command,
    args: [SERVER_SCRIPT],
    env: { ...runtime.env },
    cwd: PLUGIN_ROOT
  };
}

export const inject = ['mcpManager'];

export function apply(ctx) {
  const registered = ctx.mcpManager.register('ustc_sports', buildMcpRegistration());
  const dispose = typeof registered === 'function' ? registered : registered?.dispose;
  if (typeof dispose === 'function' && typeof ctx.effect === 'function') {
    ctx.effect(() => () => {
      try {
        dispose();
      } catch {
        /* isolate MCP disposal failures */
      }
    });
  }
}
