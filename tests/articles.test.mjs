// Ideas Hub article registry: release states, author approval, selection limits, the V3 related-article rules,
// fixed filters, typed article blocks and the privacy of unreleased stories.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {allArticles, articles, draftSlugs, heldArticles, publishedArticles, homepageArticles, relatedArticles, categoryFilters, resolveArticleRefs, articleRefs, capabilities, CATEGORY_ORDER, wordCount, HOMEPAGE_LIMIT, RELATED_LIMIT, checkArticle, outline} from '../src/content/articles/index.mjs';
import {authors} from '../src/content/authors.mjs';
import {home} from '../src/pages/home.mjs';
import {ideasPage, articlePage} from '../src/pages/inner.mjs';
import {articles as siteArticles} from '../src/site.mjs';
import {loadPrivateCatalogue} from '../scripts/private-catalogue.mjs';
import {RELEASE_DATE as WEEK_2_DATE} from '../src/content/articles/release.mjs';
import crmModule from '../src/content/articles/crm-implementation-roadmap.mjs';
import composableModule from '../src/content/articles/composable-cdp-vs-traditional-cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LEGACY = ['choosing-the-right-cdp-for-your-growth-stage', 'why-ai-needs-human-centered-strategy', '3-common-mistakes-in-martech-implementation'];
// The first three Phase 1 V3 stories, published 22 December 2026: slug, V3 release order and author.
// Every other expectation below is derived from the registry, so a future release needs no change to the counts here.
const RELEASE_DATE = '2026-12-22';
const RELEASED_V3 = [['composable-cdp-vs-traditional-cdp', 1, 'suganth'], ['website-to-crm-lead-capture', 2, 'kavya'], ['ai-agents-vs-chatbots-vs-copilots', 3, 'karpagavalli']];
// The Week 2 release: dated by release.mjs, the planned deployment day.
const WEEK_2 = [['crm-implementation-roadmap', 4, 'balaji'], ['first-party-data-strategy', 5, 'karpagavalli'], ['ai-lead-qualification-agent', 6, 'kavya']];
const WEEK_2_NEWEST = WEEK_2.map(c => c[0]).reverse();
const cards = html => [...html.matchAll(/class="editorial-item[^"]*"><a href="\/ideas-hub\/([^"]+)"/g)].map(m => m[1]);
const filters = html => [...html.matchAll(/<button data-filter="([^"]+)"/g)].map(m => m[1].replace(/&amp;/g, '&'));
// Fixture of the earlier held state: the named V3 stories as unapproved, undated release candidates. Never written to the repository.
const hold = slugs => allArticles.map(a => slugs.includes(a.slug) ? {...a, status: 'release-candidate', authorApproved: false, published: null, updated: null} : a);
const V3 = RELEASED_V3.map(c => c[0]);
const bySlug = slug => allArticles.find(a => a.slug === slug);
// Current release states, read from the registry.
const PUBLISHED = allArticles.filter(a => a.status === 'published');
const CANDIDATES = allArticles.filter(a => a.status === 'release-candidate');
// Newest first; on the same day the later release order is newer.
const newestFirst = list => [...list].sort((a, b) => b.published.localeCompare(a.published) || (b.releaseOrder || 0) - (a.releaseOrder || 0));

test('a normal build publishes exactly the published stories, newest first, and holds back every other story', () => {
 for (const slug of [...LEGACY, ...V3]) assert.equal(bySlug(slug)?.status, 'published', slug + ' stays published');
 assert.equal(new Set(allArticles.map(a => a.slug)).size, allArticles.length, 'slugs are unique');
 assert.deepEqual(articles.map(a => a.slug), newestFirst(PUBLISHED).map(a => a.slug), 'a normal build publishes every published story, newest first');
 assert.deepEqual(draftSlugs, allArticles.filter(a => a.status !== 'published').map(a => a.slug), 'every candidate and draft is held');
 assert.deepEqual(heldArticles.map(a => a.slug), draftSlugs);
 assert.equal(siteArticles, articles, 'site.mjs re-exports the public list');
 for (const a of LEGACY.map(bySlug)) assert.equal(a.published, '2026-09-12', a.slug + ' keeps its real publication date');
});

test('the released V3 stories are published with their approved V3 bylines on the deployment date', () => {
 for (const [slug, order, authorId] of RELEASED_V3) {
  const a = bySlug(slug);
  assert.equal(a.status, 'published');
  assert.equal(a.releaseOrder, order);
  assert.equal(a.authorId, authorId);
  assert.equal(a.authorApproved, true, slug + ' byline approval confirmed by the owner on 21 December 2026');
  assert.equal(a.published, RELEASE_DATE, slug + ' carries the actual deployment date');
  assert.equal(a.updated, RELEASE_DATE);
  assert.equal(a.author, authors[authorId]);
 }
 assert.deepEqual(authors.suganth, {name: 'Suganth', title: 'Senior Dev', linkedin: 'https://www.linkedin.com/in/suganth-devops/'});
 assert.deepEqual(authors.kavya, {name: 'Kavya R', title: 'Head of Marketing & Partnership', linkedin: 'https://www.linkedin.com/in/r-kavya-sri-780863b1/'});
 assert.deepEqual(authors.karpagavalli, {name: 'Karpagavalli', title: 'Director', linkedin: 'https://www.linkedin.com/in/karpagavalli-r-90a44939a/'});
 for (const slug of LEGACY) assert.equal(bySlug(slug).author, null, 'no name is assigned retrospectively to ' + slug);
});

test('the Week 2 stories are published with approved bylines on the one planned deployment day', () => {
 for (const [slug, order, authorId] of WEEK_2) {
  const a = bySlug(slug);
  assert.equal(a.status, 'published');
  assert.equal(a.releaseOrder, order);
  assert.equal(a.author, authors[authorId]);
  assert.equal(a.authorApproved, true, slug + ' approval confirmed by the owner on 22 December 2026');
  assert.equal(a.published, WEEK_2_DATE);
  assert.equal(a.updated, WEEK_2_DATE);
  assert.ok(wordCount(a) >= 1200 && wordCount(a) <= 1800, `${slug} has ${wordCount(a)} words`);
 }
});

test('release candidates carry no publication date and stay out of every public page until released', () => {
 for (const a of CANDIDATES) {
  assert.equal(a.authorApproved, false, a.slug + ': the approval flag is set together with the actual publication date');
  assert.ok(a.published == null, a.slug + ' is not dated');
  assert.ok(a.updated == null, a.slug + ' has no updated date');
  assert.ok(Number.isInteger(a.releaseOrder) && a.releaseOrder > 0, a.slug + ' has a release order');
  assert.ok(a.author && a.author === authors[a.authorId], a.slug + ' carries a complete approved byline record');
  assert.ok(!articles.includes(a), a.slug + ' is not published');
 }
 assert.equal(new Set(allArticles.filter(a => a.releaseOrder).map(a => a.releaseOrder)).size, allArticles.filter(a => a.releaseOrder).length, 'release orders are unique');
 const rendered = [home(), ideasPage(), ...articles.map(articlePage)].join('');
 for (const a of heldArticles) {
  assert.ok(!rendered.includes('/ideas-hub/' + a.slug), a.slug + ' URL leaked');
  assert.ok(!rendered.includes(a.title), a.slug + ' title leaked');
  assert.ok(!rendered.includes(a.image.src.replace('.webp', '')), a.slug + ' image leaked');
 }
});

test('publishing requires an approved byline, a real past or present date and no scheduling', () => {
 const published = {...composableModule, authorApproved: false};
 assert.throws(() => checkArticle(published), /byline for Suganth is not approved/);
 assert.doesNotThrow(() => checkArticle(composableModule));
 assert.throws(() => checkArticle({...composableModule, published: '2999-01-01', updated: '2999-01-01'}), /in the future/);
 assert.doesNotThrow(() => checkArticle(crmModule), 'the planned deployment day in release.mjs may be prepared ahead');
 assert.throws(() => checkArticle({...composableModule, published: '2026-02-30', updated: '2026-02-30'}), /real YYYY-MM-DD/);
 assert.throws(() => checkArticle({...composableModule, status: 'release-candidate', authorApproved: false}), /carry no publication dates/);
 assert.throws(() => checkArticle({...composableModule, seoTitle: 'X | InnooRyze'}), /brand suffix/);
 assert.throws(() => checkArticle({...composableModule, relatedSlugs: []}), /retired/);
 assert.throws(() => checkArticle({...composableModule, authorId: 'someone'}), /unknown or incomplete author/);
});

test('a held story never appears in the Hub; every published story is linked and rendered', () => {
 const heldList = hold(V3);
 const hub = ideasPage(heldList);
 for (const a of heldList.filter(x => x.status !== 'published')) {
  assert.ok(!hub.includes('/ideas-hub/' + a.slug), a.slug + ' URL leaked');
  assert.ok(!hub.includes(a.title), a.slug + ' title leaked');
  assert.ok(!hub.includes(a.image.src), a.slug + ' image leaked');
 }
 const rendered = [home(), ideasPage(), ...articles.map(articlePage)].join('');
 for (const a of articles) assert.ok(rendered.includes('/ideas-hub/' + a.slug), a.slug + ' is linked');
 assert.ok(!/\[\[[a-z0-9-]+\|/.test(rendered), 'unresolved [[article|anchor]] reference rendered');
});

test('publication counts: each release adds exactly one Hub card and the homepage always shows three', () => {
 const base = publishedArticles(hold(V3)).length;
 for (let n = 0; n <= V3.length; n++) {
  const expected = base + n;
  const list = hold(V3.slice(n));
  assert.equal(cards(ideasPage(list)).length, expected, n + ' releases');
  assert.equal(new Set(cards(ideasPage(list))).size, expected, 'no duplicate cards');
  assert.equal(homepageArticles(list).length, HOMEPAGE_LIMIT);
 }
 // The Week 2 release: three on the same day, so the homepage shows 6, 5, 4 and the Hub every story.
 assert.deepEqual(homepageArticles().map(a => a.slug), WEEK_2_NEWEST);
 assert.deepEqual(cards(ideasPage()), articles.map(a => a.slug), 'the Hub shows every published story, newest first');
 assert.ok(WEEK_2_NEWEST.every(slug => home().includes('/ideas-hub/' + slug)), 'the homepage shows the three new stories');
});

test('Another perspective: shared tags first, then category, then newest; three at most, newest first', () => {
 // The six stories of the first two releases, then the current registry at the end.
 const six = allArticles.filter(a => !WEEK_2_NEWEST.includes(a.slug));
 const rel = slug => relatedArticles(six.find(a => a.slug === slug), six).map(a => a.slug);
 // The CDP guide shares "cdp" and "customer-data-strategy" with the composable story; the rest fill by recency.
 assert.deepEqual(rel('choosing-the-right-cdp-for-your-growth-stage'), ['ai-agents-vs-chatbots-vs-copilots', 'website-to-crm-lead-capture', 'composable-cdp-vs-traditional-cdp']);
 assert.ok(rel('choosing-the-right-cdp-for-your-growth-stage').includes('composable-cdp-vs-traditional-cdp'));
 // The human-centred AI story shares "ai-agents" and "human-oversight" with the agents comparison.
 assert.ok(rel('why-ai-needs-human-centered-strategy').includes('ai-agents-vs-chatbots-vs-copilots'));
 for (const a of publishedArticles(six)) {
  const r = relatedArticles(a, six);
  assert.ok(r.length <= RELATED_LIMIT && r.length === Math.min(RELATED_LIMIT, publishedArticles(six).length - 1), a.slug);
  assert.ok(!r.includes(a) && new Set(r).size === r.length, a.slug + ' never itself or duplicated');
  for (let i = 1; i < r.length; i++) assert.ok(r[i - 1].published >= r[i].published, a.slug + ' newest first');
 }
 // A newer unrelated story never displaces tag matches.
 const crowded = [...six, {...bySlug('website-to-crm-lead-capture'), slug: 'zz-newer-unrelated', status: 'published', published: '2026-12-23', updated: '2026-12-23', tags: ['unrelated'], category: 'MarTech'}];
 const forCdp = relatedArticles(crowded.find(a => a.slug === 'composable-cdp-vs-traditional-cdp'), crowded).map(a => a.slug);
 assert.ok(forCdp.includes('choosing-the-right-cdp-for-your-growth-stage'), 'the tag match keeps its place');
 // With the three original stories only, each recommends the other two.
 const three = hold(V3).filter(a => !WEEK_2_NEWEST.includes(a.slug));
 for (const a of publishedArticles(three)) assert.equal(relatedArticles(a, three).length, 2);
 // With every story public, each story recommends three.
 for (const a of articles) assert.equal(relatedArticles(a).length, RELATED_LIMIT);
 // A withdrawn story disappears from every recommendation.
 const withdrawn = six.map(a => a.slug === 'composable-cdp-vs-traditional-cdp' ? {...a, status: 'draft'} : a);
 for (const a of publishedArticles(withdrawn)) assert.ok(!relatedArticles(a, withdrawn).some(r => r.slug === 'composable-cdp-vs-traditional-cdp'));
});

test('with at least four public stories every article shows three related cards in the full editorial row', () => {
 assert.ok(articles.length > RELATED_LIMIT);
 for (const a of articles) assert.match(articlePage(a), /class="editorial-grid related-grid related-three"/, a.slug);
});

test('Ideas Hub filters: All and the four topics, always, in the approved order', () => {
 assert.deepEqual(categoryFilters(), ['All', 'AI & Agents', 'Customer Experience', 'MarTech', 'Data & Intelligence']);
 assert.deepEqual(filters(ideasPage()), categoryFilters());
 assert.deepEqual(filters(ideasPage(hold(V3))), categoryFilters(), 'releases never change the filters');
 assert.match(ideasPage(), /<p class="filter-empty" hidden>/, 'the empty state remains for a topic with no story yet');
 for (const a of allArticles) assert.ok(CATEGORY_ORDER.includes(a.category), a.slug);
});

test('V3 articles render opening paragraphs, stable section ids, plain quotes and notes, and the closing byline', () => {
 const a = bySlug('website-to-crm-lead-capture');
 const html = articlePage(a);
 assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
 assert.deepEqual([...html.matchAll(/<section id="(section-\d+)">/g)].map(m => m[1]), ['section-0', 'section-1', 'section-2', 'section-3']);
 assert.deepEqual(outline(a).map(o => o[0]), ['section-0', 'section-1', 'section-2', 'section-3']);
 assert.match(html, /<div class="article-body"><p>A buyer enquires/, 'opening paragraphs sit above the first section');
 assert.match(html, /<p><strong>40 received<\/strong><br>The website saved 40/, 'a note is a plain paragraph with a bold label');
 assert.ok(!/<blockquote|<aside|class="[^"]*(callout|note-box|quote-box)/.test(html), 'no boxed quotes or callouts');
 assert.match(html, /By <a href="#author-bio">Kavya R<\/a> · Published/);
 const bio = html.indexOf('id="author-bio"'), next = html.indexOf('class="article-next-step"'), lastSection = html.lastIndexOf('</section>', bio);
 assert.ok(lastSection > 0 && bio > lastSection && next > bio, 'the byline follows the last paragraph and precedes the next step');
 assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/r-kavya-sri-780863b1\/" target="_blank" rel="noopener noreferrer"/);
 assert.ok(html.includes('href="/growth-systems/martech-consulting-enablement"') && html.includes('/contact?interest=MarTech%20Consulting%20%26%20Enablement'));
});

test('V3 tables and source links are accessible and open external sources safely', () => {
 const a = bySlug('composable-cdp-vs-traditional-cdp');
 const html = articlePage(a);
 assert.match(html, /<div class="article-table" role="region" aria-label="Decision, Composable approach, Integrated approach" tabindex="0"><table role="table"><thead role="rowgroup">/);
 assert.match(html, /<th role="columnheader" scope="col">Decision<\/th>/);
 assert.match(html, /<th role="rowheader" scope="row">Where do we correct a bad match\?<\/th>/);
 assert.match(html, /<a href="https:\/\/hightouch\.com\/blog\/composable-cdp" target="_blank" rel="noopener noreferrer">Hightouch describes a warehouse approach<\/a>/);
});

test('conditional article links resolve only once the target is public', () => {
 const cdp = bySlug('choosing-the-right-cdp-for-your-growth-stage');
 assert.deepEqual(articleRefs(cdp).conditional, ['composable-cdp-vs-traditional-cdp']);
 const ref = '[[composable-cdp-vs-traditional-cdp|composable vs traditional CDP]]';
 assert.doesNotMatch(resolveArticleRefs(ref, hold(V3)), /<a /, 'plain text while the target is held');
 assert.match(resolveArticleRefs(ref, allArticles), /<a href="\/ideas-hub\/composable-cdp-vs-traditional-cdp">/);
 assert.match(articlePage(cdp), /<a href="\/ideas-hub\/composable-cdp-vs-traditional-cdp">/, 'now a live link in the published CDP guide');
 for (const a of articles) assert.ok(!articleRefs(a).strict.some(s => draftSlugs.includes(s)), a.slug);
});

test('every article is well formed: metadata, plan, tags, image pair and alt text', () => {
 for (const a of allArticles) {
  assert.ok(capabilities[a.primaryCapability], a.slug);
  assert.ok(a.seoTitle && a.metaDescription && a.searchIntent && a.imageBrief, a.slug + ' metadata');
  assert.ok(a.plan.topic && a.plan.entity && a.plan.questions.length >= 2 && a.plan.entities.length >= 2, a.slug + ' plan');
  assert.ok(a.tags.length >= 3, a.slug + ' tags');
  assert.match(a.image.src, /^\/assets\/images\/ideas-hub\/articles\/[a-z0-9-]+\/article-hero\.webp$/);
  assert.equal(a.image.srcset, a.image.src.replace('.webp', '-800.webp') + ' 800w, ' + a.image.src + ' 1600w');
  for (const f of [a.image.src, a.image.src.replace('.webp', '-800.webp')]) assert.ok(fs.existsSync(path.join(root, 'public', f)), f);
  assert.ok(a.image.alt.length > 30, a.slug + ' needs descriptive alt text');
  assert.ok(a.metaDescription.length <= 160 && a.seoTitle.length + ' | InnooRyze'.length <= 65, a.slug + ' title/description length');
 }
 assert.equal(new Set(allArticles.map(a => a.metaDescription)).size, allArticles.length, 'meta descriptions are unique');
 assert.equal(new Set(allArticles.map(a => a.seoTitle)).size, allArticles.length, 'SEO titles are unique');
 // The three original long-form stories still answer their question near the top and link their capability.
 for (const a of LEGACY.map(bySlug)) {
  assert.ok(wordCount(a) >= 800, `${a.slug} has ${wordCount(a)} words`);
  assert.ok(JSON.stringify(a.sections).includes('href=\\"' + capabilities[a.primaryCapability].href), a.slug + ' links its primary capability in the body');
 }
});

test('the release preview is refused on an indexable build', () => {
 const r = spawnSync(process.execPath, ['--input-type=module', '-e', "await import('./src/content/articles/index.mjs')"], {cwd: root, env: {...process.env, IDEAS_PREVIEW: 'release', SITE_INDEXABLE: 'true'}, encoding: 'utf8'});
 assert.notEqual(r.status, 0);
 assert.match(r.stderr, /cannot be used for an indexable build/);
 const ok = spawnSync(process.execPath, ['--input-type=module', '-e', "const m=await import('./src/content/articles/index.mjs');console.log(JSON.stringify(m.articles.map(a=>[a.slug,a.published,a.preview===true])))"], {cwd: root, env: {...process.env, IDEAS_PREVIEW: 'release', IDEAS_PREVIEW_DATE: '2026-12-22', SITE_INDEXABLE: 'false'}, encoding: 'utf8'});
 assert.equal(ok.status, 0, ok.stderr);
 const shown = JSON.parse(ok.stdout);
 assert.equal(shown.length, PUBLISHED.length + CANDIDATES.length, 'the local preview shows every published story and every release candidate');
 for (const a of CANDIDATES) assert.ok(shown.some(([slug, date, preview]) => slug === a.slug && date === '2026-12-22' && preview), a.slug + ' carries the provisional preview date');
 for (const a of PUBLISHED) assert.ok(shown.some(([slug, date, preview]) => slug === a.slug && date === a.published && !preview), a.slug + ' keeps its real date');
 for (const a of allArticles.filter(x => x.status === 'draft')) assert.ok(!shown.some(([slug]) => slug === a.slug), a.slug + ' drafts never preview');
});

test('no unreleased story from the private catalogue exists anywhere in the repository', {skip: !loadPrivateCatalogue() && 'private catalogue not present on this machine'}, () => {
 const catalogue = loadPrivateCatalogue();
 const skip = new Set(['.git', 'node_modules', '.preview-release']);
 const files = [];
 const walk = dir => { for (const e of fs.readdirSync(dir, {withFileTypes: true})) { if (skip.has(e.name)) continue; const full = path.join(dir, e.name); if (e.isDirectory()) walk(full); else if (/\.(mjs|js|json|md|html|css|txt|xml|csv)$|^(\.htaccess|_headers|_redirects)$/.test(e.name)) files.push(full); } };
 walk(root);
 for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  for (const entry of catalogue) {
   assert.ok(!text.includes(entry.slug), `private slug ${entry.slug} in ${path.relative(root, file)}`);
   for (const t of entry.titles) assert.ok(!text.includes(t), `private title of ${entry.slug} in ${path.relative(root, file)}`);
  }
 }
 assert.ok(catalogue.length > 0, 'the private catalogue was read');
 for (const entry of catalogue) assert.ok(!allArticles.some(a => a.slug === entry.slug), entry.slug + ' is in the registry: move it out of the catalogue articles folder before adding it');
});
