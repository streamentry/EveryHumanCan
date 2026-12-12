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
