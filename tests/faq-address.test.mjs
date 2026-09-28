// FAQ sections on the four capability/AI pages, and the registered address in every place it is published.
// The FAQs are visible content only: no FAQ structured data is generated (the schema validator forbids that type).
import test from 'node:test';
import assert from 'node:assert/strict';
import {faqs} from '../src/content/faqs.mjs';
import {faqSection} from '../src/components/faq.mjs';
import {servicePage, agentsPage, contactPage} from '../src/pages/inner.mjs';
import {services, site} from '../src/site.mjs';
import {policies} from '../src/content/policies.mjs';

const ADDRESS = ['11/1, 1st Floor Krishnarayapuram Thoatta Saalaigal,', 'Chettipalayam,', 'Coimbatore South,', 'Coimbatore-641201,', 'Tamil Nadu,', 'India'];
const FAQ_ROUTES = ['/growth-systems/experience-design-enablement', '/growth-systems/martech-consulting-enablement', '/growth-systems/data-intelligence-activation', '/ai-agents'];

test('exactly the four approved pages carry three FAQs each', () => {
 assert.deepEqual(Object.keys(faqs).sort(), [...FAQ_ROUTES].sort());
 for (const r of FAQ_ROUTES) assert.equal(faqs[r].length, 3, r);
});

test('each FAQ is an accessible disclosure with unique, linked ids', () => {
 for (const r of FAQ_ROUTES) {
  const html = faqSection(r);
  const buttons = [...html.matchAll(/<button type="button" class="faq-toggle" id="([^"]+)" aria-expanded="false" aria-controls="([^"]+)">/g)];
  assert.equal(buttons.length, 3, r);
  for (const [, q, a] of buttons) assert.match(html, new RegExp(`id="${a}" role="region" aria-labelledby="${q}"`));
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, r + ' duplicate ids');
  assert.match(html, /<h2 id="[^"]+">Frequently asked questions<\/h2>/);
  assert.equal((html.match(/<h3>/g) || []).length, 3);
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
