// Browser smoke checks; Node 22 + locally installed Chrome/Chromium.
// No npm dependencies, internet connection, or learner data.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const chrome = process.env.CHROME_BIN || ['google-chrome','google-chrome-stable','chromium','chromium-browser']
 .find(name=>spawnSync(name,['--version'],{stdio:'ignore'}).status===0);
assert.ok(chrome,'Set CHROME_BIN to an installed Chromium-family browser.');
const profile=await mkdtemp(join(tmpdir(),'ehc-browser-'));
const args=['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'];
const proc=spawn(chrome,args,{stdio:'ignore'});
let ws, serial=0;
const pending=new Map(), requests=[], exceptions=[];
async function until(fn, label, timeout=15000){
 const start=Date.now();
 while(Date.now()-start<timeout){
  const value=await fn(); if(value)return value;
  await delay(100);
 }
 throw Error('Timed out: '+label);
}
function call(method,params={}){
 return new Promise((resolve,reject)=>{
  const id=++serial;
  const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout: '+method));},15000);
  pending.set(id,{resolve,reject,timer,method});
  ws.send(JSON.stringify({id,method,params}));
 });
}
async function evaluate(expression){
 const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
 if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));
 return r.result.value;
}
async function navigate(path){
 const url=new URL('../docs/'+path,import.meta.url).href;
 const nav=await call('Page.navigate',{url});
 assert.ok(!nav.errorText,nav.errorText);
 await until(async()=>evaluate('location.href === '+JSON.stringify(url)+' && document.readyState === "complete"'),'load '+path);
}
async function layout(label,width,height){
 await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});
 const measured=await evaluate('({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})');
 assert.ok(Math.abs(measured.w-width)<=1 && measured.scroll<=measured.w+1,label+' horizontal overflow: '+JSON.stringify(measured));
}
const eq=(actual,expected,label)=>assert.equal(actual,expected,label);
const get=(id,prop='textContent')=>evaluate('document.getElementById('+JSON.stringify(id)+')['+JSON.stringify(prop)+']');
const click=id=>evaluate('document.getElementById('+JSON.stringify(id)+').click()');
const select=(id,value)=>evaluate('(()=>{const el=document.getElementById('+JSON.stringify(id)+');el.value='+JSON.stringify(value)+';el.dispatchEvent(new Event("change",{bubbles:true}));})()');
async function checkAnswerContext(expectedLabel,expectedProgress,expectedProblem){
 const doc=await call('DOM.getDocument',{depth:0});
 const {nodeId}=await call('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'#answer'});
 assert.ok(nodeId,'answer field exists');
 const {nodes}=await call('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:false});
 const answer=nodes.find(node=>node.role?.value==='textbox');
 assert.ok(answer&&!answer.ignored,'answer exposed as an accessible textbox');
 eq(answer.name?.value,expectedLabel,'localized accessible answer name');
 const description=answer.description?.value??'';
 assert.ok(description.includes(expectedProgress),'accessible progress: '+description);
 assert.ok(description.includes(expectedProblem),'accessible equation: '+description);
}

async function checkVisualControl(id,expected){
 const doc=await call('DOM.getDocument',{depth:0});
 const {nodeId}=await call('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'#'+id});
 const {nodes}=await call('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:false});
 const button=nodes.find(node=>node.role?.value==='button'&&!node.ignored);
 assert.ok(button,'accessible button '+id);
 eq(button.name?.value,expected,'button accessible name '+id);
 const shape=await evaluate('(()=>{const b=document.getElementById('+JSON.stringify(id)+');const r=b.getBoundingClientRect();return {height:r.height,width:r.width,icon:!!b.querySelector("svg[aria-hidden=true]"),label:b.querySelector("span").textContent}})()');
 assert.ok(shape.height>=48&&shape.width>=48&&shape.icon&&shape.label===expected,'visible icon and 48px touch target '+id);
}
async function enter(value){
 await evaluate('document.getElementById("answer").focus();document.getElementById("answer").value='+JSON.stringify(value));
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
 await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13});
}
try{
 const port=await until(async()=>{try{return (await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0]}catch{return null}},'Chrome startup',30000);
 const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 const target=pages.find(p=>p.type==='page');
 assert.ok(target?.webSocketDebuggerUrl,'Chrome page target');
 ws=new WebSocket(target.webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('CDP connection timeout')),10000);ws.addEventListener('open',()=>{clearTimeout(timer);resolve()},{once:true});ws.addEventListener('error',()=>{clearTimeout(timer);reject(Error('CDP connection failed'))},{once:true});});
 ws.addEventListener('message',event=>{
  const message=JSON.parse(event.data);
  if(message.id){const p=pending.get(message.id);if(!p)return;pending.delete(message.id);clearTimeout(p.timer);if(message.error)p.reject(Error(p.method+': '+JSON.stringify(message.error)));else p.resolve(message.result);}
  if(message.method==='Network.requestWillBeSent' && /^https?:/i.test(message.params.request.url))requests.push(message.params.request.url);
  if(message.method==='Runtime.exceptionThrown')exceptions.push(message.params.exceptionDetails.text);
 });
 await call('Page.enable');await call('Runtime.enable');await call('Network.enable');
 await call('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
 await navigate('index.html');
 await until(async()=>get('practice','hidden').then(x=>x===false),'learner script ready');
 for(const w of [320,360,768])await layout('practice',w,800);
 await layout('practice',360,800);
 const lesson=await evaluate('JSON.parse(document.getElementById("lesson-data").textContent)');
 eq(await get('problem'),'27 + 15 = ?','first exercise');
 await checkAnswerContext(lesson.strings.en.answer,'Problem 1 of 8','27 + 15 = ?');
 eq(await get('example-panel','open'),false,'example initially collapsed');
 eq(await get('step-meter','value'),1,'initial position');
 await evaluate('document.querySelector("#example-panel summary").click()');
 eq(await get('example-panel','open'),true,'example can expand');
 await layout('expanded example',320,800);
 await evaluate('document.querySelector("#example-panel summary").click()');
 eq(await get('example-panel','open'),false,'example can collapse');
 for(const id of ['check','hint','skip'])await checkVisualControl(id,lesson.strings.en[id]);
 await enter('');eq(await get('feedback'),lesson.strings.en.invalid,'empty input');
 await enter('41');eq(await get('feedback'),lesson.strings.en.retry,'wrong answer');
 for(let n=1;n<=3;n++){await click('hint');eq(await evaluate('document.getElementById("hints").children.length'),n,'hint '+n);}
 eq(await get('hint','disabled'),true,'hint limit');
 const readHintShapes=()=>evaluate('Array.from(document.querySelectorAll("#hints .hint-visual"),v=>({hidden:v.getAttribute("aria-hidden"),sides:[v.children[0],v.children[2]].map(side=>({rods:side.querySelectorAll(".hint-rod").length,dots:side.querySelectorAll(".hint-dot").length,rodCells:[...side.querySelectorAll(".hint-rod")].map(r=>r.children.length)}))}))');
 const shapes=await readHintShapes();
 assert.deepEqual(shapes.map(v=>v.sides.map(s=>[s.rods,s.dots])),[[[2,0],[1,0]],[[0,7],[0,5]],[[0,12],[1,2]]],'correct place-value representations for first exercise');
 assert.ok(shapes.every(v=>v.hidden==='true'&&v.sides.every(s=>s.rodCells.every(n=>n===10))),'decorative diagrams; ten cells per rod');
 assert.ok((await get('hints')).includes('Regroup: 12 = 10 + 2'),'accessible text equivalent');
 assert.ok(!(await get('hints')).includes('= 42'),'hints do not reveal final answer');
 await layout('all visual hints',320,800);

 await select('language','vi');
 eq(await evaluate('document.documentElement.lang'),'vi','document language');
 eq(await get('feedback'),lesson.strings.vi.retry,'localized feedback preserved');
 assert.deepEqual(await readHintShapes(),shapes,'language switch preserves diagrams');
 assert.ok((await get('hints')).includes('Đổi chục: 12 = 10 + 2'),'localized regrouping text');
 await checkAnswerContext(lesson.strings.vi.answer,'Bài 1 trên 8','27 + 15 = ?');
 for(const id of ['check','skip'])await checkVisualControl(id,lesson.strings.vi[id]);
 await layout('Vietnamese practice',320,800);
 await enter('42');eq(await get('feedback'),lesson.strings.vi.correct,'correct answer');
 eq(await evaluate('document.activeElement.id'),'next','keyboard submission moves focus');
 eq(await get('check','hidden'),true,'single primary action');
 await checkVisualControl('next',lesson.strings.vi.next);
 await call('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
 await call('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,nativeVirtualKeyCode:13});
 eq(await get('problem'),'38 + 24 = ?','next via keyboard');
 eq(await evaluate('document.activeElement.id'),'answer','next focus');
 await checkAnswerContext(lesson.strings.vi.answer,'Bài 2 trên 8','38 + 24 = ?');
 eq(await get('step-meter','value'),2,'next question position');
 eq(await evaluate('document.getElementById("hints").children.length'),0,'next question clears hints');
 await checkVisualControl('hint',lesson.strings.vi.hint);
 for(let n=1;n<8;n++)await click('skip');
 eq(await get('complete','hidden'),false,'completed session');
 eq(await evaluate('document.activeElement.id'),'done','completion focus');
 await click('restart');eq(await get('problem'),'27 + 15 = ?','restart');
 for(const n of [1,2]){
  await select('session',String(n));
  for(let i=0;i<lesson.sessionSize;i++){
   const item=lesson.exercises[n*lesson.sessionSize+i];
   eq(await get('problem'),item.a+' + '+item.b+' = ?','session '+n+' item '+i);
   await enter(String(item.a+item.b));eq(await get('feedback'),lesson.strings.vi.correct,'correct sum');
   await click('next');
  }
  eq(await get('complete','hidden'),false,'completed session '+n);
 }
 // Returning to the page restores the select controls; the lesson must match them.
 await select('language','vi');await select('session','2');
 await evaluate('window.beforeReturn=true;document.getElementById("answer").value="99"');
 await navigate('educators/guide.html');
 await evaluate('history.back()');
 await until(async()=>evaluate('location.pathname.endsWith("/docs/index.html") && document.readyState==="complete"').catch(()=>false),'return to practice');
 eq(await evaluate('window.beforeReturn===undefined'),true,'page reloaded rather than resumed from memory');
 eq(await get('language','value'),'vi','browser restored the language control');
 eq(await get('session','value'),'2','browser restored the session control');
 await until(async()=>evaluate('document.documentElement.lang==="vi"'),'page language matches the restored control',3000);
 const resumed=lesson.exercises[2*lesson.sessionSize];
 eq(await get('problem'),resumed.a+' + '+resumed.b+' = ?','problem matches the restored session');
 eq(await get('answer','value'),'','typed answer is not restored');
 console.log('PASS offline learner flow, EN/VI, three sessions, keyboard Enter/focus, 320/360/768px layouts');
 await navigate('educators/index.html');
 await layout('educator index',320,800);
 for(const width of [360,768,320])await layout('visual educator portal',width,800);
 const portalControls=await evaluate('[...document.querySelectorAll("main a,main summary")].map(e=>({h:e.getBoundingClientRect().height,w:e.getBoundingClientRect().width,icon:!!e.querySelector("svg[aria-hidden=true]"),en:!!e.querySelector("[lang=en]"),vi:!!e.querySelector("[lang=vi]")}))');
 eq(portalControls.length,10,'eight links and two disclosure controls');
 assert.ok(portalControls.every(c=>c.h>=48&&c.w>=48&&c.icon&&c.en&&c.vi),'educator controls have bilingual labels, icons and large tap targets');
 const doc=await call('DOM.getDocument',{depth:0});
 const {nodeId}=await call('DOM.querySelector',{nodeId:doc.root.nodeId,selector:'a[href="guide.html"]'});
 const {nodes}=await call('Accessibility.getPartialAXTree',{nodeId,fetchRelatives:false});
 const guideLink=nodes.find(n=>n.role?.value==='link'&&!n.ignored);
 assert.ok(guideLink?.name?.value.includes('Adult guide & keys')&&guideLink.name.value.includes('Hướng dẫn'),'guide link accessible name');
 const initial=await evaluate('[...document.querySelectorAll("details")].every(d=>!d.open)');
 assert.ok(initial,'optional educator details initially collapsed');
 for(const i of [0,1]){
  await evaluate('document.querySelectorAll("details summary")['+i+'].click()');
  assert.ok(await evaluate('document.querySelectorAll("details")['+i+'].open'),'educator disclosure expands');
  await layout('expanded educator details',320,800);
  await evaluate('document.querySelectorAll("details summary")['+i+'].click()');
 }
 assert.ok(await evaluate('document.querySelector(".banner").getClientRects().length>0'),'approval warning visible');

 const links=await evaluate('[...document.querySelectorAll("a")].map(a=>a.getAttribute("href"))');
 assert.ok(links.includes('guide.html')&&links.includes('../index.html')&&links.filter(x=>x.startsWith('print/')).length===6);
 await navigate('educators/guide.html');await layout('adult guide',320,800);
 await call('Emulation.clearDeviceMetricsOverride');
 const pagesizes={A4:[8.27,11.69],Letter:[8.5,11]};
 for(const name of ['practice-1','practice-2','practice-3','assessment-a','assessment-b','assessment-c']){
  await navigate('educators/print/'+name+'.html');await layout(name,320,800);
  await call('Emulation.clearDeviceMetricsOverride');
  eq(await evaluate('document.querySelectorAll(".equation").length'),8,'worksheet items');
  eq(await evaluate('document.querySelectorAll("[data-key]").length'),0,'worksheet key exposure');
  await call('Emulation.setEmulatedMedia',{media:'print'});
  eq(await evaluate('getComputedStyle(document.querySelector(".screen-only")).display'),'none','screen-only navigation hidden when printing');
  const worksheet=await evaluate('({items:[...document.querySelectorAll(".equation")].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility==="visible").length,work:[...document.querySelectorAll(".work")].map(e=>e.getBoundingClientRect().height),font:parseFloat(getComputedStyle(document.querySelector(".problems li")).fontSize)})');
  eq(worksheet.items,8,'all print problems visible');
  eq(worksheet.work.length,10,'eight working spaces plus two explanation lines');
  assert.ok(worksheet.work.every(h=>h>=31),'minimum 24pt writing space');
  assert.ok(worksheet.font>=18,'minimum 14pt question size');
  for(const [paper,[paperWidth,paperHeight]] of Object.entries(pagesizes)){
   const printed=await call('Page.printToPDF',{paperWidth,paperHeight,printBackground:false,displayHeaderFooter:false,preferCSSPageSize:false});
   const pdf=Buffer.from(printed.data,'base64');
   assert.ok(pdf.subarray(0,5).toString()==='%PDF-' && pdf.length>1000,'valid print output');
   const count=(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;
   eq(count,1,name+' '+paper+' must fit one sheet');
   console.log('PASS print '+name+' '+paper+': '+count+' page(s)');
  }
  await call('Emulation.setEmulatedMedia',{media:''});
 }
 assert.deepEqual(requests,[],'unexpected remote page requests');
 assert.deepEqual(exceptions,[],'uncaught browser exceptions');
 console.log('PASS no HTTP(S) page requests or uncaught script exceptions; simulated offline Chromium only');
}finally{
 if(ws)ws.close();
 proc.kill();
 await Promise.race([new Promise(resolve=>proc.once('exit',resolve)),delay(2500)]);
 await rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});
}
