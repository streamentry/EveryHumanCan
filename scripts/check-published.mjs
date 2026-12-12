// Deployment-only verification. Never included in the public docs/ artifact.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';

export const publishedBase='https://streamentry.github.io/EveryHumanCan/';
export const routes=Object.freeze([
 ['', 'index.html'],
 ['educators/', 'educators/index.html'],
 ['educators/guide.html', 'educators/guide.html'],
 ...['practice-1','practice-2','practice-3','assessment-a','assessment-b','assessment-c'].map(name=>['educators/print/'+name+'.html','educators/print/'+name+'.html'])
].map(pair=>Object.freeze(pair)));
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
export function validateDeployment(base,revision){
 assert.equal(new URL(base).href,publishedBase,'unexpected deployment origin/path');
 assert.match(revision,/^[0-9a-f]{40}$/,'expected immutable commit SHA');
}
export async function verifyPage(base,revision,route,expected,fetcher=fetch){
 validateDeployment(base,revision);
 const url=new URL(route,base);
 url.searchParams.set('rev',revision);
 const response=await fetcher(url,{redirect:'error',cache:'no-store',headers:{'Cache-Control':'no-cache'},signal:AbortSignal.timeout(12000)});
 assert.ok(response.ok,'HTTP '+response.status+' at '+route);
 assert.match(response.headers.get('content-type')??'',/^text\/html(?:;|$)/i,'unexpected content type at '+route);
 const body=Buffer.from(await response.arrayBuffer());
 assert.equal(digest(body),digest(expected),'deployed bytes differ at '+route);
}
async function main(){
 const base=process.env.PUBLISHED_URL??publishedBase;
 const revision=process.env.GITHUB_SHA;
 validateDeployment(base,revision??'');
 const expected=await Promise.all(routes.map(async ([route,path])=>[route,await readFile(new URL('../docs/'+path,import.meta.url))]));
 for(let attempt=1;attempt<=6;attempt++){
  const checks=await Promise.allSettled(expected.map(([route,bytes])=>verifyPage(base,revision,route,bytes)));
  const errors=checks.flatMap((result,i)=>result.status==='rejected'?[expected[i][0]+': '+result.reason.message]:[]);
  if(!errors.length){
   console.log('PASS: all '+routes.length+' public HTML routes match the tested commit '+revision);
   return;
  }
  console.error('Deployment check '+attempt+'/6: '+errors.join('; '));
  if(attempt<6)await delay(attempt*5000);
 }
 throw Error('Published review pack is not verified; inspect Pages deployment and retry.');
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))await main();
