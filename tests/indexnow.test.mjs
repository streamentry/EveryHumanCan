import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildIndexNowPayload, prepareKeyFile, submitIndexNow } from '../scripts/indexnow.mjs';
import { publishedBase, routes } from '../scripts/check-published.mjs';

const key = '0123456789abcdef0123456789abcdef';

test('IndexNow key file is generated only when configured and contains the exact key', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'everyhumancan-indexnow-'));
  try {
    assert.equal(await prepareKeyFile('', directory), false);
    assert.equal(await prepareKeyFile(key, directory), true);
    assert.equal(await readFile(join(directory, key + '.txt'), 'utf8'), key + '\n');
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('IndexNow payload scopes a valid key to this Pages path and lists published HTML routes', () => {
  const payload = buildIndexNowPayload(key);
  assert.equal(payload.host, 'streamentry.github.io');
  assert.equal(payload.keyLocation, publishedBase + key + '.txt');
  assert.deepEqual(payload.urlList, routes.map(([route]) => new URL(route, publishedBase).href));
  assert.ok(payload.urlList.every(url => url.startsWith(publishedBase)));
});

test('IndexNow rejects invalid keys and unexpected hosts before sending', () => {
  assert.throws(() => buildIndexNowPayload('short'), /8-128 hexadecimal/);
  assert.throws(() => buildIndexNowPayload('g'.repeat(32)), /8-128 hexadecimal/);
  assert.throws(() => buildIndexNowPayload(key, 'https://example.com/'), /unexpected IndexNow site URL/);
});

test('IndexNow submits one UTF-8 JSON request and confirms only HTTP 200', async () => {
  let request;
  const result = await submitIndexNow(key, async (url, options) => {
    request = { url, options };
    return { status: 200 };
  });
  assert.equal(request.url, 'https://api.indexnow.org/indexnow');
  assert.equal(request.options.method, 'POST');
  assert.equal(request.options.headers['Content-Type'], 'application/json; charset=utf-8');
  assert.deepEqual(JSON.parse(request.options.body), buildIndexNowPayload(key));
  assert.deepEqual(result, { skipped: false, count: routes.length });
  await assert.rejects(() => submitIndexNow(key, async () => ({ status: 422 })), /HTTP 422/);
});

test('IndexNow safely skips notifications when the optional key is not configured', async () => {
  let called = false;
  assert.deepEqual(await submitIndexNow('', async () => { called = true; }), { skipped: true });
  assert.equal(called, false);
});
