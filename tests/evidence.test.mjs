import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {enquiryExample} from '../src/components/enquiry-path.mjs';
import {missedAt,countsWith,storyOf} from '../public/enquiry-model.js';
import {interests} from '../src/site.mjs';
import article from '../src/content/articles/website-to-crm-lead-capture.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const count=(text,part)=>text.split(part).length-1;
const home=read('dist/index.html');

test('the enquiry path uses the figures of the article it cites, and says it is an example',()=>{
 const labels=article.blocks.filter(b=>b.type==='note').map(b=>Number.parseInt(b.label));
 assert.deepEqual(enquiryExample.stages.map(s=>s.count),labels);
 assert.equal(enquiryExample.answered,labels.at(-1));
 assert.match(home,/Worked example from <a [^>]+>our Ideas Hub<\/a>, not an industry benchmark/);
});
test('the diagram draws one line per enquiry in both views',()=>{
 const group=name=>home.match(new RegExp(`<g class="${name}">(.*?)</g>(?=<g class="lane-|<path class="lane-near")`))[1];
 assert.equal(count(group('lane-through'),'<path'),29);
 for(const name of ['lane-lost','lane-caught']){assert.equal(count(group(name),'<path'),11);assert.equal(count(group(name),'<circle'),11);}
 for(const row of home.match(/<div class="path-ticks".*?<\/div>/g))assert.equal(count(row,'<i'),40);
});
test('the followed enquiries and the step switches add up to the stage counts',()=>{
 const stories=Array.from({length:enquiryExample.received},(_,i)=>storyOf(i+1)),counts=enquiryExample.stages.map(s=>s.count),gaps=counts.slice(1).map((c,i)=>counts[i]-c);
 gaps.forEach((gap,i)=>assert.equal(stories.filter(s=>s.step===i+1).length,gap));
 for(const s of stories)assert.ok(s.asked&&(!s.step||(s.lostTitle&&s.lostText&&s.caughtText)));
 // Each story sits on the line the diagram draws for it.
 const lost=home.match(/<g class="lane-lost">(.*?)<g class="lane-caught">/)[1];
 stories.forEach((s,i)=>{if(s.step)assert.match(lost.split(`<g class="step-${s.step}">`)[1].split('</g>')[0],new RegExp(`data-lane="${i}"`));});
 assert.deepEqual(countsWith(40,gaps,[false,false,false]),counts);
 assert.deepEqual(countsWith(40,gaps,[true,false,false]),[40,40,36,33]);
 assert.deepEqual(countsWith(40,gaps,[true,true,true]),[40,40,40,40]);
});
test('the slider applies the example rate',()=>{
 assert.equal(missedAt(40,11,40),11);assert.equal(missedAt(100,11,40),28);assert.equal(missedAt(10,11,40),3);
});
test('every Contact link names a real enquiry area',()=>{
 for(const {path} of JSON.parse(read('scripts/routes.json')))for(const [,value] of read('dist'+(path==='/'?'':path)+'/index.html').matchAll(/href="\/contact\?interest=([^"]+)"/g))assert.ok(interests.includes(decodeURIComponent(value)),path+' '+value);
});
