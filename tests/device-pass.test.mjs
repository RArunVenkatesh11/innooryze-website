import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {viewportFallback,compact} from '../scripts/compact-css.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('svh declarations gain a vh fallback; custom properties are left alone',()=>{
 assert.equal(viewportFallback('.a{height:clamp(1px,50svh,9px)}'),'.a{height:clamp(1px,50vh,9px);height:clamp(1px,50svh,9px)}');
 assert.equal(viewportFallback('.a{--h:50svh}'),'.a{--h:50svh}');
});
test('compacting keeps strings and calc spacing',()=>{
 assert.equal(compact('.a {\n content: "a  ;  b";\n width: calc(1px + 2px);\n}'),'.a{content: "a  ;  b";width: calc(1px + 2px)}');
});
test('no stylesheet sets text below 11px',()=>{
 for(const file of fs.readdirSync(new URL('../src/styles/',import.meta.url))){
  const small=[...read('src/styles/'+file).matchAll(/font(?:-size)?:[^;}]*?\b(\d+(?:\.\d+)?)px/g)].filter(m=>Number(m[1])<11);
  assert.deepEqual(small.map(m=>m[0]),[],file);
 }
});
test('capability and platform heroes link to Contact with a valid interest',async()=>{
 const {interests}=await import('../src/site.mjs');
 for(const route of ['growth-systems','growth-systems/experience-design-enablement','growth-systems/martech-consulting-enablement','growth-systems/data-intelligence-activation','platforms/salesforce','platforms/zoho','platforms/adobe','platforms/braze','platforms/segment']){
  const link=read('dist/'+route+'/index.html').match(/hero-enquiry" href="\/contact\?interest=([^"]+)"/);
  assert.ok(link,route);assert.ok(interests.includes(decodeURIComponent(link[1])),route);
 }
});
