import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';
const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8');
const data=JSON.parse(html.match(/<script id="lesson-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const script=html.match(/<script id="lesson-script">([\s\S]*?)<\/script>/)[1];
test('script parses',()=>assert.doesNotThrow(()=>new Script(script)));
test('practice has distinct regrouping exercises',()=>{
 assert.equal(data.sessionSize,8);
 assert.equal(data.exercises.length,24);
 const keys=new Set();
 for(const {a,b} of data.exercises){
  assert.ok(Number.isInteger(a)&&a>=10&&a<=99);
  assert.ok(Number.isInteger(b)&&b>=10&&b<=99);
  assert.ok(a%10+b%10>=10&&a+b<100);
  const key=[a,b].sort((x,y)=>x-y).join('+');
  assert.ok(!keys.has(key));keys.add(key);
 }
});
test('language keys match and contain nonempty text',()=>{
 assert.deepEqual(Object.keys(data.strings.en).sort(),Object.keys(data.strings.vi).sort());
 for(const locale of Object.values(data.strings)) for(const value of Object.values(locale)) assert.ok(typeof value==='string'&&value.trim());
});
test('no obvious external resources, persistence or network APIs',()=>{
 assert.doesNotMatch(html,/<(?:script|img|link)[^>]+(?:src|href)=["']https?:/i);
 assert.doesNotMatch(script,/\b(?:fetch|XMLHttpRequest|WebSocket|localStorage|sessionStorage|indexedDB)\b/);
});
test('assessment keys and distinct practice items',()=>{
 const forms=readFileSync(new URL('../pilots/numeracy/ASSESSMENTS.md',import.meta.url),'utf8');
 const rows=[...forms.matchAll(/^\| (\d+) \| (\d+) \+ (\d+) \| (\d+) \+ (\d+) \| (\d+) \+ (\d+) \|$/gm)];
 assert.equal(rows.length,8);
 const used=new Set(data.exercises.map(({a,b})=>[a,b].sort((x,y)=>x-y).join('+')));
 for(let col=0;col<3;col++){
  const sums=rows.map(row=>{const a=Number(row[2+2*col]),b=Number(row[3+2*col]);assert.ok(a%10+b%10>=10&&a+b<100);const key=[a,b].sort((x,y)=>x-y).join('+');assert.ok(!used.has(key));used.add(key);return a+b;});
  const label=['A','B','C'][col];
  const match=forms.match(new RegExp('^- '+label+': ([0-9, ]+)$','m'));
  assert.deepEqual(match[1].split(',').map(x=>Number(x.trim())),sums);
 }
});

test('practice interaction flow with minimal DOM stub',()=>{
 const nodes=new Map();
 const make=()=>({textContent:'',value:'',hidden:false,disabled:false,readOnly:false,children:[],options:[{},{},{}],events:{},attributes:{},setAttribute(name,value){this.attributes[name]=value;},focus(){},replaceChildren(){this.children=[];},append(x){this.children.push(x);},addEventListener(name,fn){this.events[name]=fn;}});
 const get=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id);};
 get('lesson-data').textContent=JSON.stringify(data);
 const document={getElementById:get,createElement:make,documentElement:{lang:'en'},title:''};
 const stepsFor=runInNewContext(script+'\n;hintSteps',{document,window:{addEventListener(){}}});
 const value=groups=>groups.reduce((sum,g)=>sum+g.count*(g.kind==='rod'?10:1),0);
 for(const p of [...data.exercises,{a:15,b:25},{a:19,b:29}]){
  for(const l of Object.values(data.strings)){
   const [tens,ones,regroup]=stepsFor(p,l);
   const aO=p.a%10,bO=p.b%10;
   assert.equal(value(tens.left),p.a-aO);assert.equal(value(tens.right),p.b-bO);
   assert.equal(value(ones.left),aO);assert.equal(value(ones.right),bO);
   assert.equal(value(regroup.left),aO+bO);assert.equal(value(regroup.right),aO+bO);
   assert.equal(regroup.left[0].count,10);assert.equal(regroup.right[0].kind,'rod');assert.equal(regroup.right[0].count,1);
   assert.equal(regroup.left[1].count,aO+bO-10);assert.equal(regroup.right[1].count,aO+bO-10);
   assert.equal(regroup.text,l.hint3+(aO+bO)+' = 10 + '+(aO+bO-10));assert.equal(regroup.note,l.hint3Detail);
   for(const step of [tens,ones,regroup])assert.ok(!step.text.includes('= '+(p.a+p.b)),'do not show final sum');
  }
 }
 assert.equal(get('problem').textContent,'27 + 15 = ?');
 assert.equal(get('example-panel').open,false);assert.equal(get('step-meter').value,1);assert.equal(get('check-text').textContent,data.strings.en.check);
 get('answer').value='';get('form').events.submit({preventDefault(){}});
 assert.equal(get('feedback').textContent,data.strings.en.invalid);
 get('answer').value='41';get('form').events.submit({preventDefault(){}});
 assert.equal(get('feedback').textContent,data.strings.en.retry);assert.equal(get('feedback-help').hidden,false);assert.equal(get('feedback-ok').hidden,true);
 get('hint').events.click();assert.equal(get('hints').children.length,1);
 const first=get('hints').children[0];assert.equal(first.children[0].textContent,'Tens: 20 + 10');
 const picture=first.children[1];assert.equal(picture.attributes['aria-hidden'],'true');
 assert.equal(picture.children[0].children[0].children.length,2);assert.equal(picture.children[2].children[0].children.length,1);
 assert.ok(picture.children[0].children[0].children.every(rod=>rod.children.length===10));
 get('language').events.change({target:{value:'vi'}});assert.equal(document.documentElement.lang,'vi');
 assert.equal(get('hints').children.length,1);
 assert.equal(get('hints').children[0].children[0].textContent,'Chục: 20 + 10');
 assert.equal(get('feedback').textContent,data.strings.vi.retry);
 assert.equal(get('session').options[0].textContent,'Buổi 1');assert.equal(get('hint-text').textContent,data.strings.vi.hint);
 get('answer').value='42';get('form').events.submit({preventDefault(){}});
 assert.equal(get('feedback').textContent,data.strings.vi.correct);assert.equal(get('next').hidden,false);assert.equal(get('check').hidden,true);assert.equal(get('feedback-ok').hidden,false);assert.equal(get('feedback-help').hidden,true);
 get('next').events.click();assert.equal(get('problem').textContent,'38 + 24 = ?');assert.equal(get('step-meter').value,2);assert.equal(get('check').hidden,false);assert.equal(get('hints').children.length,0);
 for(let i=1;i<8;i++)get('skip').events.click();
 assert.equal(get('complete').hidden,false);
 get('restart').events.click();assert.equal(get('problem').textContent,'27 + 15 = ?');
 assert.equal(get('practice').hidden,false);assert.equal(get('complete').hidden,true);
 get('session').events.change({target:{value:'1'}});assert.equal(get('problem').textContent,'24 + 19 = ?');
 get('session').events.change({target:{value:'2'}});assert.equal(get('problem').textContent,'26 + 19 = ?');
 get('answer').value='45';get('form').events.submit({preventDefault(){}});assert.equal(get('feedback').textContent,data.strings.vi.correct);
});

// Chromium puts back earlier <select> choices after the lesson script runs, before pageshow.
test('lesson matches the language and session its controls show once the page is ready',()=>{
 const start=(language,session)=>{
  const nodes=new Map();
  const make=()=>({value:'',options:[{},{},{}],children:[],setAttribute(){},focus(){},replaceChildren(){},append(){},addEventListener(){}});
  const get=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id);};
  get('lesson-data').textContent=JSON.stringify(data);
  const document={getElementById:get,createElement:make,documentElement:{lang:'en'},title:''};
  const listeners={};
  runInNewContext(script,{document,window:{addEventListener(name,fn){listeners[name]=fn;}}});
  assert.equal(get('problem').textContent,'27 + 15 = ?');
  get('language').value=language;get('session').value=session;get('answer').value='4';
  listeners.pageshow();
  return {lang:document.documentElement.lang,problem:get('problem').textContent,answer:get('answer').value};
 };
 assert.deepEqual(start('en','0'),{lang:'en',problem:'27 + 15 = ?',answer:'4'});
 assert.deepEqual(start('vi','2'),{lang:'vi',problem:'26 + 19 = ?',answer:''});
 for(const [language,session] of [['',''],['fr','3'],['toString','-1'],['en','1.5']])
  assert.deepEqual(start(language,session),{lang:'en',problem:'27 + 15 = ?',answer:'4'},'unknown control values use the defaults');
});

function sheetItems(path){
 const text=readFileSync(new URL('../pilots/numeracy/print/'+path,import.meta.url),'utf8');
 return [...text.matchAll(/^\d+\. (\d+) \+ (\d+) = _+$/gm)].map(r=>({a:Number(r[1]),b:Number(r[2])}));
}
test('printable practice matches each digital session',()=>{
 for(let n=0;n<3;n++)assert.deepEqual(sheetItems('practice-'+(n+1)+'.md'),data.exercises.slice(n*data.sessionSize,(n+1)*data.sessionSize));
});
test('printable assessment matches facilitator master',()=>{
 const forms=readFileSync(new URL('../pilots/numeracy/ASSESSMENTS.md',import.meta.url),'utf8');
 const rows=[...forms.matchAll(/^\| (\d+) \| (\d+) \+ (\d+) \| (\d+) \+ (\d+) \| (\d+) \+ (\d+) \|$/gm)];
 for(let n=0;n<3;n++)assert.deepEqual(sheetItems('assessment-'+['a','b','c'][n]+'.md'),rows.map(r=>({a:Number(r[2+2*n]),b:Number(r[3+2*n])})));
});
test('network-blocking content security policy present',()=>{
 assert.match(html,/connect-src 'none'/);assert.match(html,/form-action 'none'/);
});

// Accessible context must update via the existing progress and problem elements.
test('answer input references current problem and progress',()=>{
 assert.match(html,/<input\b[^>]*\bid="answer"[^>]*\baria-describedby="progress problem"/);
 assert.match(html,/<h2\b[^>]*\bid="progress"/);
 assert.match(html,/<p\b[^>]*\bid="problem"/);
 assert.match(html,/<label\b[^>]*\bfor="answer"/);
});

test('visual controls retain visible labels and decorative inline icons',()=>{
 for(const id of ['check','hint','next','skip','restart']){
  const button=html.match(new RegExp('<button id="'+id+'"[^>]*>([\\s\\S]*?)<\\/button>'))?.[1];
  assert.ok(button,id);assert.match(button,/<svg[^>]*aria-hidden="true"[^>]*focusable="false"/);assert.match(button,new RegExp('<span id="'+id+'-text">[^<]+<\\/span>'));
 }
 assert.match(html,/<details id="example-panel"[^>]*open>/);assert.match(html,/<progress id="step-meter"[^>]*aria-hidden="true"/);
 assert.match(html,/50 \+ 12 = 60 \+ 2 = 62/);
 assert.doesNotMatch(html,/<svg[^>]*(?:src|href)=/i);
});
