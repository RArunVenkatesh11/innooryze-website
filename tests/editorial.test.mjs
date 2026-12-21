// Phase 3 editorial punctuation check: prohibited dashes fail wherever a reader or search result sees them; code,
// URLs and CSS custom properties never do. The check itself runs over every served file in npm run check.
import test from 'node:test';
import assert from 'node:assert/strict';
import {checkHtml, checkText, checkScript, decode} from '../scripts/editorial-check.mjs';
import {allArticles} from '../src/content/articles/index.mjs';
import {articlePage, creditsPage, ideasPage, productsPage, aboutPage, contactPage, casePage} from '../src/pages/inner.mjs';
import {home} from '../src/pages/home.mjs';
import {work, products, leadryzeCrm, services} from '../src/site.mjs';

const page = (head, body) => `<!doctype html><html><head>${head}</head><body>${body}</body></html>`;
const types = issues => issues.map(i => i.field + ': ' + i.type);

test('a prohibited dash in a title, meta, attribute, JSON-LD or visible text fails, in any encoding', () => {
 assert.deepEqual(types(checkHtml(page('<title>Ideas Hub — Thinking | InnooRyze</title>', ''), '/')), ['title: em dash']);
 assert.deepEqual(types(checkHtml(page('<title>Ideas Hub &mdash; Thinking</title>', ''), '/')), ['title: em dash']);
 assert.deepEqual(types(checkHtml(page('<title>Ideas Hub &#8212; Thinking</title>', ''), '/')), ['title: em dash']);
 assert.deepEqual(types(checkHtml(page('<title>Ideas Hub &#x2014; Thinking</title>', ''), '/')), ['title: em dash']);
 assert.deepEqual(types(checkHtml(page('<meta property="og:title" content="A &ndash; B">', ''), '/')), ['meta og:title: en dash']);
 assert.deepEqual(types(checkHtml(page('<meta name="description" content="Plan -- then build">', ''), '/')), ['meta description: repeated hyphens']);
 assert.deepEqual(types(checkHtml(page('', '<img alt="A team ― at work" src="/a.webp">'), '/')), ['alt attribute: horizontal bar']);
 assert.deepEqual(types(checkHtml(page('', '<button aria-label="Close — dialog">x</button>'), '/')), ['aria-label attribute: em dash']);
 assert.deepEqual(types(checkHtml(page('', '<p>Credit — Name</p>'), '/')), ['visible text: em dash']);
 assert.deepEqual(types(checkHtml(page('<script type="application/ld+json">{"@type":"Article","headline":"A \\u2014 B"}</script>', ''), '/')), ['JSON-LD headline: em dash']);
 assert.deepEqual(types(checkText('- [About — Us](https://innooryze.com/about): text', '/llms.txt')), ['text: em dash']);
 assert.deepEqual(types(checkScript("status.textContent = 'Sending — please wait';", '/forms.js')), ['script string: em dash']);
});

test('valid hyphens, URLs, CSS custom properties, scripts, styles and comments pass', () => {
 const ok = page(
  '<title>First-party data and end-to-end journeys | InnooRyze</title><meta name="description" content="Human-in-the-loop AI-powered agents."><style>:root{--header-h:104px}.a{margin:var(--motion-distance)}</style><script>let i=3;i--;el.style.setProperty("--motion-parallax","0")</script><script type="application/ld+json">{"@type":"WebPage","@id":"https://innooryze.com/a--b#page","url":"https://example.com/x--y","name":"First-party data"}</script>',
  '<!-- note -- here --><a href="https://script.google.com/macros/s/AKfy--cbx/exec" title="Opens a new tab">Valid link</a><p>Visit https://example.com/a--b for more.</p><p>Write to team@example--co.com today.</p><p>2026-12-21</p>');
 assert.deepEqual(checkHtml(ok, '/'), []);
 assert.deepEqual(checkScript("const v = getComputedStyle(el).getPropertyValue('--header-h'); el.style.setProperty('--motion-distance', '12px'); // comment — ignored\n/* block — ignored */ x--;", '/motion.js'), []);
 assert.equal(decode('A &amp; B &rsquo; &#8212; &#x2013;'), 'A & B \u2019 \u2014 \u2013');
});

test('the corrected browser titles and credits render without the old separator', () => {
 const caseTitles = work.map(w => w.metaTitle).filter(Boolean);
 assert.ok(caseTitles.includes('Dynalektric: Industrial Website & RFQ Journey'));
 assert.ok(caseTitles.includes('Qualtura: Website Experience & Zoho Integration'));
 assert.ok(caseTitles.includes('Treffer Technologies: CRM & MarTech Enablement'));
 assert.ok(caseTitles.includes('Building IMMA: Marketing Maturity Assessment'));
 for (const t of caseTitles) assert.doesNotMatch(t, /[\u2013\u2014]/);
 const credits = creditsPage();
 assert.match(credits, /Digital connection \(fauxels \/ Pexels\)/);
 assert.match(credits, /Interactive light installation \(Maximus Beaumont \/ Unsplash\)/);
 assert.doesNotMatch(credits, /[\u2013\u2014]/);
});

test('page templates, product and service copy and every repository article are free of prohibited dashes', () => {
 const rendered = [home(), ideasPage(), productsPage(), aboutPage(), contactPage(), creditsPage(), ...work.map(casePage), ...allArticles.map(articlePage)];
 for (const html of rendered) assert.deepEqual(checkHtml(page('', html), 'render'), []);
 const copy = JSON.stringify([products, leadryzeCrm, services, allArticles.map(a => [a.title, a.seoTitle, a.metaDescription, a.summary, a.imageAlt, a.type])]);
 assert.doesNotMatch(copy, /[\u2013\u2014\u2015]|(?<![\w/])--(?![\w-])/);
});
