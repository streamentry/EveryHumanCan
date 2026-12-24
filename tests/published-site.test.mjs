import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile,readdir } from 'node:fs/promises';
import { sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { publishedBase,routes,validateDeployment,verifyPage } from '../scripts/check-published.mjs';
import { readBuild,readPage } from '../scripts/indexnow.mjs';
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
test('only the learner activity is indexable; the adult pack, worksheets and assessments stay noindex',async()=>{
 // strategy/SEO-GEO.md: an assessment found in search is no longer independent.
 const docs=fileURLToPath(new URL('../docs/',import.meta.url));
 const built=(await readdir(docs,{recursive:true})).filter(name=>name.endsWith('.html')).map(name=>name.split(sep).join('/')).sort();
 assert.deepEqual(built,routes.map(([,path])=>path).sort(),'every published HTML file must be a verified route');
 for(const [route,path] of routes){
  const {noindex}=readPage(await readFile(new URL('../docs/'+path,import.meta.url),'utf8'));
  assert.equal(noindex,route!=='',path+(route===''?' must stay indexable':' must stay noindex'));
 }
 assert.deepEqual([...(await readBuild(docs,new URL(publishedBase))).keys()],[publishedBase],'IndexNow may announce the learner activity only');
});
