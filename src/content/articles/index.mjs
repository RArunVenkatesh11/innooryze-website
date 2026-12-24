// Ideas Hub article registry: the only list of articles in this repository. One module per article in this folder.
//
// The repository is public, so it holds only articles that are live or prepared for the next release. Every other
// draft lives in the private catalogue outside the repository (see docs/CONTENT_GUIDE.md) and never enters Git.
//
// status 'published'          rendered, listed, in the sitemap, llms.txt and Article schema. Needs real published and
//                             updated dates (YYYY-MM-DD) and, for a named byline, authorApproved: true.
// status 'release-candidate'  prepared for the next release, with its approved structure, byline, tags and images.
//                             Never rendered by a normal or production build. The local release preview
//                             (IDEAS_PREVIEW=release, npm run preview:release) renders it as if published on a
//                             provisional date so the release can be reviewed. That preview is refused on any
//                             indexable build.
// status 'draft'              never rendered or referenced by any build.
//
// To release a candidate: once its author has approved the final text and named byline, set status 'published',
// authorApproved: true, and the actual deployment date (RELEASE_DATE in release.mjs) as both published and updated. The build fails if a published
// article's byline is unapproved or its dates or images are missing.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {authors, validAuthor} from '../authors.mjs';
import {resolveIndexable} from '../../config/environment.mjs';
import {RELEASE_DATE} from './release.mjs';

import cdp from './choosing-the-right-cdp-for-your-growth-stage.mjs';
import humanAi from './why-ai-needs-human-centered-strategy.mjs';
import martechMistakes from './3-common-mistakes-in-martech-implementation.mjs';
import composable from './composable-cdp-vs-traditional-cdp.mjs';
import leadCapture from './website-to-crm-lead-capture.mjs';
import agentsVs from './ai-agents-vs-chatbots-vs-copilots.mjs';
import crmRoadmap from './crm-implementation-roadmap.mjs';
import firstPartyData from './first-party-data-strategy.mjs';
import leadQualification from './ai-lead-qualification-agent.mjs';

// Registry order is the last tie-break when two articles share a publication date and release order.
const registry = [cdp, humanAi, martechMistakes, composable, leadCapture, agentsVs, crmRoadmap, firstPartyData, leadQualification];

// The Ideas Hub filters, in this order, always. A topic with no published article keeps its filter and shows the
// Hub's existing empty state. Every article belongs to exactly one of these categories.
export const CATEGORY_ORDER = ['AI & Agents', 'Customer Experience', 'MarTech', 'Data & Intelligence'];
// Each article's primary capability: its closing link and the enquiry interest it pre-selects.
export const capabilities = {
 'experience-design-enablement': {href: '/growth-systems/experience-design-enablement', label: 'Explore Experience Design & Enablement', interest: 'Experience Design & Enablement'},
 'martech-consulting-enablement': {href: '/growth-systems/martech-consulting-enablement', label: 'Explore MarTech Consulting & Enablement', interest: 'MarTech Consulting & Enablement'},
 'data-intelligence-activation': {href: '/growth-systems/data-intelligence-activation', label: 'Explore Data Intelligence & Activation', interest: 'Data Intelligence & Activation'},
 'ai-agents': {href: '/ai-agents', label: 'Explore custom AI Agents & Automation', interest: 'AI Agents & Automation'}
};
export const HOMEPAGE_LIMIT = 3;
export const RELATED_LIMIT = 3;
const ROLES = ['hub', 'supporting', 'bridge'];
const STATUSES = ['published', 'release-candidate', 'draft'];
const BLOCKS = ['heading', 'paragraph', 'subheading', 'list', 'quote', 'note', 'table'];

// ---- Local release preview --------------------------------------------------------------------------------------
// IDEAS_PREVIEW=release renders release candidates on IDEAS_PREVIEW_DATE (default: today in Singapore). Local review
// only: an indexable (production) build refuses it, so a provisional date can never reach the live site.
export const previewRelease = process.env.IDEAS_PREVIEW === 'release';
if (previewRelease && resolveIndexable()) throw Error('IDEAS_PREVIEW=release is a local review mode and cannot be used for an indexable build');
const singaporeToday = () => new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
export const previewDate = previewRelease ? (process.env.IDEAS_PREVIEW_DATE || singaporeToday()) : null;

const validDay = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && new Date(d + 'T00:00:00Z').toISOString().slice(0, 10) === d;
if (previewRelease && !validDay(previewDate)) throw Error('IDEAS_PREVIEW_DATE must be YYYY-MM-DD');
const publicRoot = fileURLToPath(new URL('../../../public/', import.meta.url));
const derivative = src => src.replace(/\.webp$/, '-800.webp');
// [[slug|anchor]] links to another article only while that article is published; until then the anchor renders as
// plain text. Write the sentence so it reads naturally either way. Plain <a href="/ideas-hub/..."> links are
// unconditional, so a published article may use them only for published targets.
const ARTICLE_REF = /\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g;
const plain = html => html.replace(ARTICLE_REF, '$2').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const isLegacy = section => Array.isArray(section);
const categoryKey = c => c.toLowerCase().replace(/[^a-z0-9]/g, '');
const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const esc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Block text is plain text with Markdown links: [anchor](https://...) for sources, [anchor](/path) for site pages.
// External links open in a new tab, like every other external article link.
export function inline(text) {
 return esc(text).replace(/\[([^\]]+)\]\((https:\/\/[^\s()]+|\/(?!\/)[^\s()]+)\)/g, (_, anchor, href) =>
  href.startsWith('/') ? `<a href="${href}">${anchor}</a>` : `<a href="${href}" target="_blank" rel="noopener noreferrer">${anchor}</a>`);
}
// Blocks become HTML once, so rendering, word counts and link checks all see the same text.
function blockHtml(b) {
 switch (b.type) {
  case 'heading': case 'subheading': case 'paragraph': case 'quote': return {...b, html: inline(b.text)};
  case 'note': return {...b, html: inline(b.text), labelHtml: inline(b.label)};
  case 'list': return {...b, itemsHtml: b.items.map(inline)};
  case 'table': return {...b, rowsHtml: b.rows.map(r => r.map(inline))};
 }
}

// Every piece of text in an article, for word counts and link checks. Legacy sections are [heading, html].
export function articleText(a) {
 if (a.blocks) return a.blocks.map(b => b.html !== undefined ? [b.labelHtml || '', b.html].join(' ') : b.itemsHtml ? b.itemsHtml.join(' ') : b.rowsHtml ? b.rowsHtml.flat().join(' ') : '').join(' ');
 return a.sections.map(s => isLegacy(s) ? s.join(' ') : [s.heading, ...s.body.map(b => typeof b === 'string' ? b : b.h3 || [...(b.ul || b.ol || []), ...(b.table ? [b.table.caption, ...b.table.head, ...b.table.rows.flat()] : [])].join(' '))].join(' ')).join(' ');
}
export const wordCount = a => plain(articleText(a)).split(/\s+/).filter(Boolean).length;
const articleLinks = a => [...articleText(a).matchAll(/href="([^"]+)"/g)].map(m => m[1]);
// Every article an article points to: strict links and conditional [[slug|anchor]] references.
export const articleRefs = a => ({
 strict: articleLinks(a).map(h => h.match(/^\/ideas-hub\/([^/?#]+)/)?.[1]).filter(Boolean),
 conditional: [...articleText(a).matchAll(ARTICLE_REF)].map(m => m[1])
});
// The section navigation: [id, heading] for each H2, in reading order.
export const outline = a => a.blocks
 ? a.blocks.filter(b => b.type === 'heading').map(b => [b.id, b.html])
 : a.sections.map((s, i) => ['section-' + i, isLegacy(s) ? s[0] : s.heading]);

function check(a, slugs) {
 const fail = message => { throw Error(`Article ${a.slug || '(no slug)'}: ${message}`); };
 for (const key of ['slug', 'title', 'seoTitle', 'metaDescription', 'category', 'type', 'summary', 'status', 'image', 'imageAlt', 'imageBrief', 'primaryCapability', 'searchIntent']) if (!a[key]) fail('missing ' + key);
 if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug)) fail('slug must be lowercase words joined by hyphens');
 if (!STATUSES.includes(a.status)) fail('status must be one of ' + STATUSES.join(', '));
 if (/\|\s*InnooRyze\s*$/.test(a.seoTitle)) fail('seoTitle must not carry the brand suffix; the layout appends it once');
 if (!CATEGORY_ORDER.includes(a.category)) {
  const near = CATEGORY_ORDER.find(c => categoryKey(c) === categoryKey(a.category));
  fail(near ? `category "${a.category}" must be written "${near}"` : `category must be one of ${CATEGORY_ORDER.join(', ')}`);
 }
 if (!capabilities[a.primaryCapability]) fail('unknown primaryCapability ' + a.primaryCapability);
 if (!Array.isArray(a.tags) || !a.tags.length || !a.tags.every(t => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(t))) fail('needs tags: lowercase hyphenated words used to pick related articles');
 if (a.relatedSlugs) fail('relatedSlugs is retired; related articles come from shared tags, category and recency');
 // Authoring metadata for search and answer-engine planning. Never rendered.
 const p = a.plan || {};
 if (!p.topic || !p.entity || !(p.questions?.length >= 2) || !(p.entities?.length >= 2) || !ROLES.includes(p.role)) fail('plan needs topic, entity, 2+ questions, 2+ supporting entities and a role (hub, supporting or bridge)');
 if (!!a.blocks === !!a.sections) fail('needs either blocks or sections');
 if (a.blocks) {
  let n = 0;
  for (const b of a.blocks) {
   if (!BLOCKS.includes(b.type)) fail('unsupported block ' + b.type);
   if (b.type === 'heading' && b.id !== 'section-' + n++) fail(`heading ids must run section-0, section-1, ... (found ${b.id})`);
  }
  if (!n) fail('needs at least one heading');
 } else if (!a.sections.length) fail('needs sections');
 if (a.authorId !== undefined && !validAuthor(authors[a.authorId])) fail('unknown or incomplete author ' + a.authorId);
 if (!/^\/assets\/images\/ideas-hub\/articles\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(a.image)) fail('image must be its own WebP under /assets/images/ideas-hub/articles/<folder>/');
 for (const file of [a.image, derivative(a.image)]) if (a.status !== 'draft' && !fs.existsSync(publicRoot + file.slice(1))) fail('missing image file ' + file);
 const refs = articleRefs(a);
 for (const target of [...refs.strict, ...refs.conditional]) { if (!slugs.has(target)) fail('links to an article outside this repository: ' + target + '. Write the anchor as plain text until that article is released'); if (target === a.slug) fail('links to itself'); }
 for (const target of refs.strict) if (a.status === 'published' && registry.find(x => x.slug === target).status !== 'published') fail(`links to unpublished article ${target}; publish it first or write [[${target}|anchor]]`);
 const text = articleText(a);
 for (const href of articleLinks(a)) if (/^https?:/.test(href) && !new RegExp(`href="${escapeRe(href)}" target="_blank" rel="noopener noreferrer"`).test(text)) fail('external link needs target="_blank" rel="noopener noreferrer": ' + href);
 if (a.status === 'published') {
  if (!validDay(a.published) || !validDay(a.updated)) fail('published articles need real YYYY-MM-DD published and updated dates');
  if (a.updated < a.published) fail('updated precedes published');
  // A static site has no scheduler: a future date would publish the article now, with a false date. The one
  // exception is the planned deployment day in release.mjs, so its build can be reviewed and packaged beforehand.
  if (a.published > singaporeToday() && a.published !== RELEASE_DATE) fail(`published ${a.published} is in the future; set the actual deployment date when the release is built`);
  if (a.authorId !== undefined && a.authorApproved !== true) fail(`byline for ${authors[a.authorId]?.name} is not approved; set authorApproved: true only after the author approves the final text`);
 } else if (a.published || a.updated) fail('unreleased articles carry no publication dates; assign the real deployment date at release');
}

function normalise(a) {
 const [width, height] = a.imageSize || [1600, 1067];
 const blocks = a.blocks?.map(blockHtml);
 const shaped = {...a, ...(blocks ? {blocks} : {})};
 // In the release preview a candidate takes the provisional preview date; its stored record is unchanged.
 const preview = previewRelease && a.status === 'release-candidate' ? {published: previewDate, updated: previewDate, preview: true} : {};
 return {...shaped, ...preview, tags: a.tags || [], releaseOrder: a.releaseOrder || 0, author: a.authorId ? authors[a.authorId] : null,
  readTime: Math.max(1, Math.ceil(wordCount(shaped) / 200)) + ' min read',
  image: {src: a.image, srcset: `${derivative(a.image)} 800w, ${a.image} 1600w`, alt: a.imageAlt, width, height}};
}

{
 const slugs = new Set();
 for (const a of registry) { if (slugs.has(a.slug)) throw Error('Duplicate article slug ' + a.slug); slugs.add(a.slug); }
 for (const a of registry) check({...a, blocks: a.blocks?.map(blockHtml)}, slugs);
}

// For tests and release tooling: the same rules the registry applies to its own modules (raw module records).
export const checkArticle = (a, slugs = new Set(registry.map(x => x.slug))) => check({...a, blocks: a.blocks?.map(blockHtml)}, slugs);

export const allArticles = registry.map(normalise);
// Public: a published article with real dates, or a release candidate inside the local release preview.
export const isPublished = a => a.status === 'published' || (a.preview === true && a.status === 'release-candidate');

// Newest publication first; a later release on the same day comes first; registry order breaks any remaining tie.
// Pure functions take the list so tests can exercise larger libraries than the one currently published.
export const publishedArticles = (list = allArticles) =>
 list.map((a, i) => [a, i]).filter(([a]) => isPublished(a)).sort(([a, i], [b, j]) => b.published.localeCompare(a.published) || (b.releaseOrder || 0) - (a.releaseOrder || 0) || i - j).map(([a]) => a);
export const homepageArticles = (list = allArticles) => publishedArticles(list).slice(0, HOMEPAGE_LIMIT);
// "Another perspective." on every article: up to three other published stories. Take the newest stories sharing an
// exact tag, then the newest in the same category, then the newest remaining. Display the chosen stories newest
// first. Recomputed on every build, so older articles pick up new releases. Never a duplicate or the article itself.
export function relatedArticles(article, list = allArticles) {
 const pool = publishedArticles(list).filter(a => a.slug !== article.slug);
 const tags = new Set(article.tags || []);
 const chosen = new Set();
 for (const match of [a => (a.tags || []).some(t => tags.has(t)), a => a.category === article.category, () => true])
  for (const a of pool) if (chosen.size < RELATED_LIMIT && match(a)) chosen.add(a.slug);
 return pool.filter(a => chosen.has(a.slug));
}
// Ideas Hub filters: always "All" and the four topics, in the approved order.
export const categoryFilters = () => ['All', ...CATEGORY_ORDER];
// Resolves [[slug|anchor]] references in rendered article HTML: a link when the target is published, text otherwise.
export function resolveArticleRefs(html, list = allArticles) {
 const live = new Set(publishedArticles(list).map(a => a.slug));
 return html.replace(ARTICLE_REF, (_, slug, text) => live.has(slug) ? `<a href="/ideas-hub/${slug}">${text}</a>` : text);
}

export const articles = publishedArticles();
// Set while the build carries articles dated for a deployment day still to come; the build prints it as a reminder.
export const awaitingRelease = articles.some(a => a.published > singaporeToday()) ? RELEASE_DATE : null;
// Articles in this repository that the current build must not expose (release candidates outside the preview).
export const heldArticles = allArticles.filter(a => !isPublished(a));
export const draftSlugs = heldArticles.map(a => a.slug);
