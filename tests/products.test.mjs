// /products and llms.txt describe LeadRyze CRM as a separate, owned product, without an invented status or route.
import test from 'node:test';
import assert from 'node:assert/strict';
import {productsPage, aboutPage} from '../src/pages/inner.mjs';
import {home} from '../src/pages/home.mjs';
import {header, footer} from '../src/components/layout.mjs';
import {leadryzeCrm, products} from '../src/site.mjs';

const html = productsPage();
const row = html.slice(html.indexOf('id="leadryze-crm"'), html.indexOf('<section class="roadmap'));

test('LeadRyze CRM has its own product row, Built by InnooRyze, before the roadmap', () => {
 assert.ok(html.indexOf('product-row-imma') < html.indexOf('id="leadryze-crm"'));
 assert.match(row, /<h2>LeadRyze CRM<\/h2>/);
 assert.match(row, /CRM \/ BUILT BY INNOORYZE/);
 assert.match(row, /LeadRyze CRM is a separate product\. LeadRyze AI is the agent that handles the first conversation\./);
});

test('LeadRyze CRM links to its Contact enquiry, not a product route', () => {
 assert.match(row, /href="\/contact\?interest=LeadRyze%20CRM"/);
 assert.doesNotMatch(row, /href="\/products\/leadryze-crm/);
 assert.ok(!products.some(p => p.slug === 'leadryze-crm'));
});

test('no status, pricing or availability is claimed for LeadRyze CRM', () => {
 for (const claim of [/available/i, /beta/i, /coming soon/i, /in development/i, /pric/i, /free/i, /launch/i]) {
  assert.doesNotMatch(row, claim);
  assert.doesNotMatch(leadryzeCrm.description + leadryzeCrm.distinction, claim);
 }
});

// Phase 2: "Our Products". The address stays /products; Agent as a Service is spelled out; the current roadmap stays
// public as it was (owner decision); no planned product is presented as available and no planned route exists.
test('the shared navigation, footer and breadcrumb parent say Our Products and still point at /products', () => {
 for (const html of [header('/'), header('/products')]) {
  assert.match(html, /<a href="\/products"[^>]*>Our Products<\/a>/);
  assert.doesNotMatch(html, />Products<\/a>/);
 }
 assert.match(footer(), /<a href="\/products">Our Products<\/a>/);
});

test('the Products hero leads with Agent as a Service and keeps the product rows in order', () => {
 assert.match(html, /<h1[^>]*>Give AI<br><em>a job to do\.<\/em><\/h1>/);
 assert.match(html, /With Agent as a Service, we set up an AI agent for a specific task\./);
 assert.doesNotMatch(html, /AaaS|SaaS/);
 const order = ['FLAGSHIP AI LEAD DESK / AVAILABLE', 'MARKETING MATURITY ASSESSMENT / AVAILABLE', 'id="leadryze-crm"', 'class="roadmap'].map(x => html.indexOf(x));
 assert.ok(order.every((v, i) => v > 0 && (i === 0 || v > order[i - 1])), 'LeadRyze AI, IMMA, CRM, roadmap');
 assert.match(html, /href="\/products\/leadryze-ai"/);
 assert.match(html, /href="\/products\/imma"/);
});

test('the roadmap is the approved Phase 2 roadmap: two planned agents, not available, no routes', () => {
 const roadmap = html.slice(html.indexOf('<section class="roadmap'), html.indexOf('</section>', html.indexOf('<section class="roadmap')));
 assert.deepEqual(products.slice(2).map(p => [p.name, p.status]), [['SiteRyze', 'Planned'], ['Marketing agent', 'Planned']]);
 assert.match(roadmap, /<p class="eyebrow">ON THE ROADMAP<\/p><div><h2>Two more jobs<br>for AI\.<\/h2><p>We’re planning agents for website updates and marketing campaigns\. Neither is available yet\.<\/p>/);
 assert.match(roadmap, /<span>01<\/span><h3>SiteRyze<\/h3><p>Ask SiteRyze to update a product page\. It would prepare the changes in your content management system and send a preview for approval\.<\/p><span class="development-label">Planned<\/span>/);
 assert.match(roadmap, /<span>02<\/span><h3>Marketing agent<\/h3><p>Start with a campaign brief\. The agent would draft email and social copy for review, then bring the results together after launch\.<\/p><span class="development-label">Planned<\/span>/);
 assert.equal((roadmap.match(/class="roadmap-row/g) || []).length, 2);
 assert.doesNotMatch(roadmap, /AVAILABLE|>Available<|In development|Campaign automation|Performance intelligence/, 'no availability claim and no old entries');
 assert.doesNotMatch(roadmap, /href="\/products\//, 'no planned product links to a product page');
 assert.ok(products.slice(2).every(p => !p.href), 'no planned product has a route');
 assert.match(roadmap, /<a class="text-link" href="\/ai-agents">Explore custom AI agents/);
});

test('the homepage product introduction and the About paragraph use the approved copy', () => {
 const h = home();
 assert.match(h, /<p class="eyebrow reveal">OUR PRODUCTS<\/p>/);
 assert.match(h, /Meet the agent that handles sales enquiries and the assessment that shows where your marketing can improve\./);
 assert.match(h, /Explore our products/);
 assert.doesNotMatch(h, /built the way we build SaaS/);
 const about = aboutPage();
 assert.match(about, /The questions we help clients answer also shape our products\. LeadRyze AI handles the first sales conversation\. IMMA helps marketing teams decide what to improve first\./);
 assert.match(about, /href="\/products\/leadryze-ai"/);
 assert.match(about, /href="\/products\/imma"/);
});

test('the Products browser title is the approved title with a single brand separator', async () => {
  const {readFileSync} = await import('node:fs');
  const build = readFileSync(new URL('../scripts/build.mjs', import.meta.url), 'utf8');
  const title = build.match(/add\('\/products','([^']+)'/)[1];
  assert.equal(title, 'Our Products: AI Agents & Business Systems');
  assert.equal(`${title} | InnooRyze`.split(' | ').length, 2, 'only the brand suffix uses a pipe');
});

test('article body links use the brand teal with an underline, and card labels have a top scrim', async () => {
  const {readFileSync} = await import('node:fs');
  const css = readFileSync(new URL('../src/styles/phase3.css', import.meta.url), 'utf8');
  assert.match(css, /\.article-page \.article-body :is\(p,li,td\) a\{color:#00707f;text-decoration:underline/);
  assert.match(css, /\.editorial-overlay::before\{[^}]*z-index:-1;pointer-events:none;background:linear-gradient\(/);
});
