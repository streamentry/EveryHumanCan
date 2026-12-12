import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { publishedBase,routes,validateDeployment,verifyPage } from '../scripts/check-published.mjs';
const rev='a'.repeat(40);
const sample=Buffer.from('<!doctype html><title>Draft</title>');
const html=(body=sample,status=200,type='text/html; charset=utf-8')=>new Response(body,{status,headers:{'content-type':type}});
test('published routes cover the standalone learner activity and adult pack',async()=>{
 assert.equal(routes.length,9);
 assert.equal(new Set(routes.map(([route])=>route)).size,9);
 for(const [,path] of routes)assert.ok((await readFile(new URL('../docs/'+path,import.meta.url))).length>0);
});
test('deployment verification accepts exact HTML and uses a revision-specific HTTPS URL',async()=>{
 await verifyPage(publishedBase,rev,'educators/',sample,async(url,options)=>{
  assert.equal(url.href,publishedBase+'educators/?rev='+rev);
  assert.equal(options.redirect,'error');assert.equal(options.cache,'no-store');
  return html();
 });
});
test('deployment verification fails closed on stale bytes, error responses and wrong media',async()=>{
 await assert.rejects(verifyPage(publishedBase,rev,'',sample,async()=>html('old')),/deployed bytes differ/);
 await assert.rejects(verifyPage(publishedBase,rev,'',sample,async()=>html('missing',404)),/HTTP 404/);
 await assert.rejects(verifyPage(publishedBase,rev,'',sample,async()=>html(sample,200,'text/plain')),/unexpected content type/);
 assert.throws(()=>validateDeployment('https://example.org/',rev),/unexpected deployment/);
 assert.throws(()=>validateDeployment(publishedBase,'main'),/immutable commit/);
});
