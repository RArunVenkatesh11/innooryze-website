import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LINES,COLUMN,stories,lines,widthOf,columns,sourceLine,volumeAt,lostOf} from '../public/enquiry-model.js';
import {interests,services} from '../src/site.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const home=read('dist/index.html');

test('the four problems cover the three capabilities and the AI agents pillar, once each',()=>{
 assert.deepEqual(Object.values(stories).map(s=>s.service),[...services.map(s=>s.name),'AI Agents & Automation']);
 for(const s of Object.values(stories)){assert.ok(interests.includes(s.service));assert.ok(fs.existsSync(new URL('../dist'+s.href+'/index.html',import.meta.url)));assert.ok(home.includes(s.tab));}
});
test('every benchmark is named and linked on the page, and the page says what is an illustration',()=>{
 const lost={visitors:70,enquiries:47,messages:75,routine:60};
 for(const [key,s] of Object.entries(stories)){
  assert.equal(s.lost,lost[key]);assert.match(s.source.url,/^https:\/\//);assert.ok(s.source.note);
  assert.ok(home.includes(`${s.lost} in 100 ${s.headline}`),key);assert.ok(home.includes(`href="${s.source.url}"`),key);
  for(const leak of s.leaks){assert.ok(home.includes(`${leak.figure} ${leak.label}`),leak.label);assert.ok(home.includes(leak.fix),leak.fix);}
  assert.match(sourceLine(s),/^Benchmark: \d+ in 100\. .+ Your numbers are an illustration\.$/);
 }
 assert.ok(home.includes(sourceLine(stories.visitors)));
 assert.match(read('public/enquiry.js'),/an illustration, not a promised result\. A few still slip through/);
});
test('the lines draw the benchmark: lost lines match the figure, stay in the drawing and never all come back',()=>{
 for(const [key,s] of Object.entries(stories)){
  const all=lines(s),wide=widthOf(s),last=curves=>curves.at(-1).at(-1);
  assert.equal(all.length,LINES);
  assert.ok(Math.abs(all.filter(l=>l.leak>=0).length/LINES*100-s.lost)<=1.25,key);
  s.leaks.forEach((leak,i)=>{const own=all.filter(l=>l.leak===i);assert.equal(own.length,leak.lines);assert.equal(own.filter(l=>l.stays).length,1);});
  for(const l of all){
   assert.equal(last(l.mended)[0],wide);
   if(l.leak<0)assert.equal(last(l.lost)[0],wide);else{const [x,y]=last(l.lost);assert.ok(x>COLUMN*(l.leak+1)&&x<COLUMN*(l.leak+2)&&y<372,key);}
   for(const curves of [l.lost,l.mended])curves.slice(1).forEach((c,i)=>assert.deepEqual(c[0],curves[i].at(-1),'runs join'));
   assert.ok([...l.lost,...l.mended].flat(2).every(Number.isFinite));
  }
 }
 assert.ok(home.includes(columns(stories.visitors,volumeAt(stories.visitors,50))),'the page serves the first problem');
});
test('the slider covers its range in round numbers and applies the benchmark rate',()=>{
 for(const s of Object.values(stories)){
  assert.deepEqual([volumeAt(s,0),volumeAt(s,100)],s.range);
  for(let i=1,before=volumeAt(s,0);i<=100;i++){const now=volumeAt(s,i);assert.ok(now>=before);assert.ok(Number(String(now).slice(2)||0)===0);before=now;}
 }
 assert.equal(lostOf(stories.visitors,1000),700);assert.equal(lostOf(stories.enquiries,100),47);assert.equal(lostOf(stories.enquiries,10),5);
});
test('every Contact link names a real enquiry area',()=>{
 for(const {path} of JSON.parse(read('scripts/routes.json')))for(const [,value] of read('dist'+(path==='/'?'':path)+'/index.html').matchAll(/href="\/contact\?interest=([^"]+)"/g))assert.ok(interests.includes(decodeURIComponent(value)),path+' '+value);
});

test('the About page shows the two approved leaders with their approved titles, profiles and articles', () => {
 const html=read('dist/about/index.html');
 const section=html.slice(html.indexOf('id="leadership"'),html.indexOf('</section>',html.indexOf('id="leadership"')));
 assert.deepEqual([...section.matchAll(/<h3>([^<]+)<\/h3><p class="leader-role">([^<]+)</g)].map(m=>[m[1],m[2]]),[['Karpagavalli','Director'],['Kavya R','Head of Marketing &amp; Partnership']]);
 for(const slug of ['ai-agents-vs-chatbots-vs-copilots','website-to-crm-lead-capture'])assert.ok(section.includes('/ideas-hub/'+slug),slug);
 assert.equal((section.match(/linkedin\.com\/in\//g)||[]).length,2);
});
test('the Zoho partnership is stated plainly, without a tier, badge or ranking', () => {
 const html=read('dist/platforms/zoho/index.html');
 assert.ok(html.includes('InnooRyze is a Zoho partner'));
 assert.ok(html.includes('/work/treffer-technologies'));
 assert.doesNotMatch(html,/Qualtura/,'Qualtura is not a Zoho CRM example (owner, 24 December 2026)');
 assert.doesNotMatch(html,/authori[sz]ed partner|premium partner|advanced partner|certified|official partner|leading zoho|best zoho/i);
});
