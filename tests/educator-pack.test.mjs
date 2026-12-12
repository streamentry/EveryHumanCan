import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const names=['practice-1','practice-2','practice-3','assessment-a','assessment-b','assessment-c'];
const read=(p)=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('educator HTML exactly matches deterministic source generator',()=>{
 execFileSync(process.execPath,[fileURLToPath(new URL('../scripts/build-educator-pack.mjs',import.meta.url)),'--check']);
});
test('all standalone learner sheets preserve item order and contain no answer key or form input',()=>{
 for(const name of names){
  const md=read('pilots/numeracy/print/'+name+'.md');
  const html=read('docs/educators/print/'+name+'.html');
  const expected=[...md.matchAll(/^\d+\. (\d+) \+ (\d+) = _+$/gm)].map(m=>[m[1],m[2]]);
  const actual=[...html.matchAll(/data-a="(\d+)" data-b="(\d+)"/g)].map(m=>[m[1],m[2]]);
  assert.equal(actual.length,8);assert.deepEqual(actual,expected);
  assert.doesNotMatch(html,/<(?:script|input|form|iframe)\b|data-key=|guide\.html/i);
  assert.match(html,/lang="vi"/);assert.match(html,/@media print/);assert.match(html,/default-src 'none'/);
 }
});
test('adult keys computed from the same six sets',()=>{
 const guide=read('docs/educators/guide.html');
 for(const name of names){
  const expected=[...read('pilots/numeracy/print/'+name+'.md').matchAll(/^\d+\. (\d+) \+ (\d+) = _+$/gm)].map(m=>Number(m[1])+Number(m[2]));
  const actual=guide.match(new RegExp('data-key="'+name+'">([0-9, ]+)</span>'));
  assert.ok(actual);assert.deepEqual(actual[1].split(', ').map(Number),expected);
 }
});
test('educator pack navigation works offline within docs directory',()=>{
 for(const p of ['index.html','guide.html',...names.map(n=>'print/'+n+'.html')]){
  const html=read('docs/educators/'+p);assert.doesNotMatch(html,/<(?:script|iframe|img|link)\b/i);
  const base=new URL('../docs/educators/'+p,import.meta.url);
  for(const m of html.matchAll(/href="([^"]+)"/g)){assert.ok(!m[1].includes(':'));assert.ok(existsSync(new URL(m[1],base)),m[1]);}
 }
});


test('visual educator navigation uses labeled local links and keeps safeguards visible',()=>{
 const portal=read('docs/educators/index.html');
 assert.match(portal,/<body class="portal">/);
 assert.match(portal,/Draft v0\.2 — educator review and local safeguarding approval required before learner use/);
 assert.match(portal,/Learning benefit not yet established/);
 assert.match(portal,/No hints, calculator or feedback/);
 assert.match(portal,/Keep future forms and keys with adults/);
 const stages=portal.match(/<ol class="sequence">([\s\S]*?)<\/ol>/)?.[1];
 assert.ok(stages);assert.equal((stages.match(/<li>/g)||[]).length,4);
 assert.ok(stages.indexOf('Baseline')<stages.indexOf('Practice')&&stages.indexOf('Practice')<stages.indexOf('14–21 days'));
 const anchors=[...portal.matchAll(/<a [^>]*>([\s\S]*?)<\/a>/g)];assert.equal(anchors.length,8);
 for(const [,content] of anchors){assert.match(content,/<svg[^>]*aria-hidden="true"[^>]*focusable="false"/);assert.match(content,/<span lang="en">[^<]+<\/span>/);assert.match(content,/<span class="vi" lang="vi">[^<]+<\/span>/);}
 assert.equal((portal.match(/<details>/g)||[]).length,2);
 assert.doesNotMatch(portal,/data-key=/);
});
