import test from 'node:test';
import assert from 'node:assert/strict';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerJoyceMeyerTools } from '../src/core/tools.mjs';
import { fetchSiteJson } from '../src/core/dataClient.mjs';

test('registerJoyceMeyerTools registers all 9 EN tools without throwing', () => {
  const server = new McpServer({ name: 'joycemeyer-en-mcp-test', version: '1.0.0' });
  assert.doesNotThrow(() => registerJoyceMeyerTools(server));
});

test('fetchSiteJson reads local EN daily.json and meta.json cleanly', async () => {
  const daily = await fetchSiteJson('daily.json');
  const meta = await fetchSiteJson('meta.json');
  assert.ok(daily && typeof daily === 'object');
  assert.ok(meta && typeof meta.counts === 'object');
});
