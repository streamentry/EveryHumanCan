import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { publishedBase, routes } from './check-published.mjs';

const keyPattern = /^[a-f0-9]{8,128}$/i;
const endpoint = 'https://api.indexnow.org/indexnow';

function validateKey(key) {
  assert.match(key, keyPattern, 'INDEXNOW_KEY must be 8-128 hexadecimal characters');
}

export function buildIndexNowPayload(key, base = publishedBase) {
  validateKey(key);
  assert.equal(new URL(base).href, publishedBase, 'unexpected IndexNow site URL');
  return {
    host: new URL(base).host,
    key,
    keyLocation: new URL(key + '.txt', base).href,
    urlList: routes.map(([route]) => new URL(route, base).href),
  };
}

export async function prepareKeyFile(key, docsDir = resolve('docs')) {
  if (!key) return false;
  validateKey(key);
  await mkdir(docsDir, { recursive: true });
  await writeFile(resolve(docsDir, key + '.txt'), key + '\n', { encoding: 'utf8', mode: 0o644 });
  return true;
}

export async function submitIndexNow(key, fetcher = fetch) {
  if (!key) return { skipped: true };
  const payload = buildIndexNowPayload(key);
  const response = await fetcher(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
  if (response.status !== 200) {
    throw new Error('IndexNow submission failed with HTTP ' + response.status);
  }
  return { skipped: false, count: payload.urlList.length };
}

async function main() {
  const mode = process.argv[2];
  const key = process.env.INDEXNOW_KEY ?? '';
  if (mode === 'prepare') {
    if (await prepareKeyFile(key)) {
      console.log('Prepared the IndexNow verification file for Pages deployment.');
    } else {
      console.log('IndexNow disabled; set the INDEXNOW_KEY Actions secret to enable it.');
    }
    return;
  }
  if (mode === 'submit') {
    const result = await submitIndexNow(key);
    console.log(result.skipped
      ? 'IndexNow disabled; no URLs submitted.'
      : 'IndexNow accepted ' + result.count + ' published page URLs.');
    return;
  }
  throw new Error('Usage: node scripts/indexnow.mjs <prepare|submit>');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
