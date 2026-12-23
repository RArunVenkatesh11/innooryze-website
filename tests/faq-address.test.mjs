// FAQ sections on the four capability/AI pages, and the registered address in every place it is published.
// The FAQs are visible content only: no FAQ structured data is generated (the schema validator forbids that type).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {answers} from '../src/content/answers.mjs';
import {answerSection} from '../src/components/answer.mjs';
import {checkStages} from '../src/content/enquiry-check.mjs';
import {summarise} from '../public/enquiry-check.js';
import {faqs} from '../src/content/faqs.mjs';
import {faqSection} from '../src/components/faq.mjs';
import {servicePage, agentsPage, contactPage} from '../src/pages/inner.mjs';
import {services, site} from '../src/site.mjs';
import {policies} from '../src/content/policies.mjs';

const ADDRESS = ['11/1, 1st Floor Krishnarayapuram Thoatta Saalaigal,', 'Chettipalayam,', 'Coimbatore South,', 'Coimbatore-641201,', 'Tamil Nadu,', 'India'];
const FAQ_ROUTES = ['/growth-systems/experience-design-enablement', '/growth-systems/martech-consulting-enablement', '/growth-systems/data-intelligence-activation', '/ai-agents'];

test('every FAQ sits on its own built page, once, with short plain answers and working links', () => {
 const routes = JSON.parse(fs.readFileSync(new URL('../scripts/routes.json', import.meta.url), 'utf8')).map(r => r.path), questions = Object.values(faqs).flat().map(([q]) => q);
 assert.equal(new Set(questions).size, questions.length, 'a question is answered on one page only');
 for (const [route, items] of Object.entries(faqs)) {
  const html = fs.readFileSync(new URL('../dist' + (route === '/' ? '' : route) + '/index.html', import.meta.url), 'utf8');
  assert.equal(html.split(faqSection(route)).length - 1, 1, route);
  assert.ok(items.length >= 3 && items.length <= 6, route);
  for (const [q, a, more] of items) {assert.match(q, /\?$/); assert.ok(a.split(/\s+/).length <= 60, q); if (more) assert.ok(routes.includes(more[0].split(/[?#]/)[0]), q + ' links to ' + more[0]);}
 }
});
test('every direct answer stands on its own and carries a complete comparison', () => {
 for (const [route, {question, answer, columns, rows}] of Object.entries(answers)) {
  const words = answer.split(/\s+/).length;
  assert.match(question, /\?$/); assert.ok(words >= 40 && words <= 75, route + ' answer has ' + words + ' words');
  for (const row of rows) assert.equal(row.length, columns.length, route);
  assert.ok(fs.readFileSync(new URL('../dist' + route + '/index.html', import.meta.url), 'utf8').includes(answerSection(route)), route);
 }
});
test('the website to CRM check finds the first stage with an open check', () => {
 assert.equal(checkStages.length, 4); for (const s of checkStages) assert.equal(s.checks.length, 3);
 const stages = (...a) => a.map((answers, i) => ({name: checkStages[i].name, answers}));
 assert.deepEqual(summarise(stages(['yes', 'yes', ''], ['yes', 'unsure', 'yes'], ['no', '', ''], ['', '', ''])), {total: 12, answered: 6, confirmed: 4, open: 2, first: 'In the CRM'});
 assert.equal(summarise(stages(['yes'], ['yes'], ['yes'], ['yes'])).first, '');
});

test('each FAQ is an accessible disclosure with unique, linked ids', () => {
 for (const r of FAQ_ROUTES) {
  const html = faqSection(r);
  const buttons = [...html.matchAll(/<button type="button" class="faq-toggle" id="([^"]+)" aria-expanded="false" aria-controls="([^"]+)">/g)];
  assert.equal(buttons.length, faqs[r].length, r);
  for (const [, q, a] of buttons) assert.match(html, new RegExp(`id="${a}" role="region" aria-labelledby="${q}"`));
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, r + ' duplicate ids');
  assert.match(html, /<h2 id="[^"]+">Frequently asked questions<\/h2>/);
  assert.equal((html.match(/<h3>/g) || []).length, faqs[r].length);
 }
});

test('the FAQ is the last section of each page body, after the existing content', () => {
 const pages = {'/ai-agents': agentsPage()};
 services.forEach(s => { pages['/growth-systems/' + s.slug] = servicePage(s); });
 for (const r of FAQ_ROUTES) {
  const html = pages[r];
  assert.ok(html.trimEnd().endsWith(faqSection(r)), r + ' FAQ must close the page body (the closing CTA follows it)');
  assert.equal(html.split('faq-section').length - 1, 1, r);
 }
});

test('the registered address is published exactly and consistently', () => {
 assert.deepEqual(site.contact.addressLines, ADDRESS);
 assert.ok(contactPage().includes('<address>' + ADDRESS.join('<br>') + '</address>'));
 for (const p of policies) {
  const flat = JSON.stringify(p.sections);
  assert.ok(flat.includes(JSON.stringify(ADDRESS).slice(1, -1)), p.key + ' carries the address lines');
  assert.doesNotMatch(flat, /Coimbatore – 641201/, p.key);
 }
});
