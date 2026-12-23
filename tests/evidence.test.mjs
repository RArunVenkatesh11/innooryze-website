import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {businesses,stories,missedAt,countsWith,gapsOf,storyOf,lanes,stageList,say} from '../public/enquiry-model.js';
import {interests,services} from '../src/site.mjs';
import article from '../src/content/articles/website-to-crm-lead-capture.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const count=(text,part)=>text.split(part).length-1;
const home=read('dist/index.html');

test('the enquiry story uses the figures of the article it cites, and the page says the examples are invented',()=>{
 const labels=article.blocks.filter(b=>b.type==='note').map(b=>Number.parseInt(b.label));
 assert.deepEqual(stories.enquiries.stages.map(s=>s.count),labels);
 assert.match(home,/Worked examples with invented people, not client results or industry benchmarks/);
});
test('the four stories cover the three capabilities and the AI agents pillar, once each',()=>{
 assert.deepEqual(Object.values(stories).map(s=>s.service),[...services.map(s=>s.name),'AI Agents & Automation']);
 for(const s of Object.values(stories)){assert.ok(interests.includes(s.service));assert.ok(fs.existsSync(new URL('../dist'+s.href+'/index.html',import.meta.url)));assert.ok(home.includes(s.tab));}
});
test('every title and stage note states the numbers its diagram draws',()=>{
 const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen'];
 for(const s of Object.values(stories)){const gaps=gapsOf(s),missed=40-s.stages.at(-1).count;
  assert.equal(gaps.reduce((a,b)=>a+b),missed);assert.ok(s.title.toLowerCase().includes('. '+words[missed]+' '),s.title);
  gaps.forEach((gap,i)=>assert.ok(s.stages[i+1].today.toLowerCase().startsWith(words[gap]+' '),s.stages[i+1].today));}
});
test('each story draws one line and one mark per person, and each person stops where the drawing says',()=>{
 for(const [key,s] of Object.entries(stories)){
  const svg=lanes(s),group=name=>svg.match(new RegExp(`<g class="${name}">(.*?)</g>(?=<g class="lane-|<path class="lane-near")`))[1],through=s.stages.at(-1).count,gaps=gapsOf(s);
  assert.equal(count(group('lane-through'),'<path'),through,key);
  for(const name of ['lane-lost','lane-caught']){assert.equal(count(group(name),'<path'),40-through);assert.equal(count(group(name),'<circle'),40-through);}
  for(const row of stageList(s).match(/<div class="path-ticks".*?<\/div>/g))assert.equal(count(row,'<i'),40);
  for(const kind of Object.keys(businesses)){
   const people=Array.from({length:40},(_,i)=>storyOf(s,i+1,kind));
   gaps.forEach((gap,i)=>assert.equal(people.filter(p=>p.step===i+1).length,gap));
   people.forEach((p,i)=>{assert.match(p.asked,/^An? [a-z].+\.$/);if(!p.step)return;assert.ok(p.lostTitle&&p.lostText&&p.caughtText);assert.match(group('lane-lost').split(`<g class="step-${p.step}">`)[1].split('</g>')[0],new RegExp(`data-lane="${i}"`));});
   assert.doesNotMatch(say(s.title,kind)+stageList(s,kind)+say(s.result,kind),/[{}]|undefined/);
  }
 }
 assert.ok(home.includes(lanes(stories.visitors))&&home.includes(stageList(stories.visitors)),'the page serves the first story');
});
test('connected steps carry people into every later stage',()=>{
 const gaps=gapsOf(stories.enquiries);
 assert.deepEqual(countsWith(40,gaps,[false,false,false]),stories.enquiries.stages.map(s=>s.count));
 assert.deepEqual(countsWith(40,gaps,[true,false,false]),[40,40,36,33]);
 assert.deepEqual(countsWith(40,gaps,[true,true,true]),[40,40,40,40]);
});
test('the slider applies the example rate',()=>{
 assert.equal(missedAt(40,11,40),11);assert.equal(missedAt(100,11,40),28);assert.equal(missedAt(10,11,40),3);
});
test('every Contact link names a real enquiry area',()=>{
 for(const {path} of JSON.parse(read('scripts/routes.json')))for(const [,value] of read('dist'+(path==='/'?'':path)+'/index.html').matchAll(/href="\/contact\?interest=([^"]+)"/g))assert.ok(interests.includes(decodeURIComponent(value)),path+' '+value);
});
