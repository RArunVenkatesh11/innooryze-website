// Editorial punctuation check (Phase 3). Finds em dashes, sentence en dashes, horizontal bars, presentation-form dashes
// and repeated hyphens in the human-readable parts of a built page, never in its code:
//   text nodes; alt, title, aria-label, aria-description and placeholder attributes; <title>; description, Open Graph
//   and Twitter meta content; human-readable JSON-LD strings; llms.txt; and string literals in browser modules.
// Entities are decoded first, so &mdash;, &#8212; and &#x2014; count. Excluded: scripts other than JSON-LD, styles,
// comments, URLs (href, src, schema url/@id/item/image), CSS custom properties, identifiers and JSON keys, so a valid
// URL with two consecutive hyphens or a --custom-property never fails. No dependencies.
//
// An approved literal (legal wording or a verbatim client quotation) that must keep a listed character goes in
// EXCEPTIONS with its reason. There are none today.
export const EXCEPTIONS = [];

const DASHES = [
 ['em dash', /\u2014/],
 ['en dash', /\u2013/],
 ['horizontal bar', /\u2015/],
 ['figure dash', /\u2012/],
 ['presentation-form dash', /[\uFE31\uFE32\uFE58\uFE63\uFF0D]/],
 ['repeated hyphens', /-{2,}/]
];
const NAMED = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', mdash: '\u2014', ndash: '\u2013', horbar: '\u2015', hyphen: '\u2010', dash: '\u2010', minus: '\u2212', rsquo: '\u2019', lsquo: '\u2018', rdquo: '\u201d', ldquo: '\u201c', middot: '\u00b7', hellip: '\u2026', rarr: '\u2192', larr: '\u2190', uarr: '\u2191', copy: '\u00a9', reg: '\u00ae', trade: '\u2122', times: '\u00d7'};
export const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : NAMED[e.toLowerCase()] ?? m);
// URLs and e-mail addresses inside prose are not punctuation.
const withoutUrls = s => s.replace(/\b(?:https?:\/\/|www\.)\S+|\S+@\S+\.\S+/g, ' ');

export function inspect(text, where, field) {
 const clean = withoutUrls(text);
 const found = [];
 for (const [type, re] of DASHES) {
  const m = clean.match(re);
  if (!m) continue;
  if (EXCEPTIONS.some(x => text.includes(x.text) && x.text.includes(m[0]))) continue;
  const i = clean.indexOf(m[0]);
  found.push({where, field, type, context: clean.slice(Math.max(0, i - 45), i + 45).replace(/\s+/g, ' ').trim()});
 }
 return found;
}

const READABLE_ATTRS = ['alt', 'title', 'aria-label', 'aria-description', 'placeholder'];
const READABLE_META = /^(description|og:title|og:description|og:image:alt|og:site_name|twitter:title|twitter:description|twitter:image:alt)$/;
// JSON-LD keys whose values are identifiers or addresses rather than prose.
const SCHEMA_SKIP = new Set(['@id', '@type', '@context', 'url', 'item', 'image', 'logo', 'sameAs', 'mainEntityOfPage', 'datePublished', 'dateModified', 'telephone', 'email', 'postalCode', 'inLanguage', 'contentUrl', 'thumbnailUrl']);
function walkSchema(value, key, where, out) {
 if (typeof value === 'string') { if (!SCHEMA_SKIP.has(key) && !/^(https?:)?\//.test(value)) out.push(...inspect(value, where, 'JSON-LD ' + key)); return; }
 if (Array.isArray(value)) { for (const v of value) walkSchema(v, key, where, out); return; }
 if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walkSchema(v, k, where, out);
}
const attrs = tag => Object.fromEntries([...tag.matchAll(/([a-zA-Z:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)].map(m => [m[1].toLowerCase(), decode(m[3] ?? m[4])]));

// Every human-readable string of one HTML document, with the field it came from.
export function checkHtml(html, where) {
 const out = [];
 let doc = html.replace(/<!--[\s\S]*?-->/g, ' ');
 for (const m of doc.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) walkSchema(JSON.parse(m[1]), '', where, out);
 doc = doc.replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, ' ');
 const title = doc.match(/<title>([\s\S]*?)<\/title>/i);
 if (title) out.push(...inspect(decode(title[1]), where, 'title'));
 for (const m of doc.matchAll(/<meta\b[^>]*>/gi)) { const a = attrs(m[0]); const name = a.name || a.property || ''; if (READABLE_META.test(name) && a.content) out.push(...inspect(a.content, where, 'meta ' + name)); }
 const body = doc.replace(/<head\b[\s\S]*?<\/head>/i, ' ');
 for (const m of body.matchAll(/<[a-zA-Z][^>]*>/g)) { const a = attrs(m[0]); for (const k of READABLE_ATTRS) if (a[k]) out.push(...inspect(a[k], where, k + ' attribute')); }
 const text = decode(body.replace(/<[^>]+>/g, '\n'));
 for (const line of text.split('\n')) if (line.trim()) out.push(...inspect(line, where, 'visible text'));
 return out;
}
// llms.txt: plain text; check every line except bare URLs.
export const checkText = (text, where) => text.split('\n').flatMap(line => inspect(line, where, 'text'));
// Browser modules: only the contents of string literals, never code, comments or CSS custom properties in selectors.
export function checkScript(js, where) {
 const code = js.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1');
 const strings = [...code.matchAll(/'((?:\\.|[^'\\\n])*)'|"((?:\\.|[^"\\\n])*)"|`((?:\\.|[^`\\])*)`/g)].map(m => m[1] ?? m[2] ?? m[3]);
 // A string that is a CSS custom property, selector or identifier is code, not copy.
 return strings.filter(s => !/^--[a-z0-9-]+$|^\[|^[.#][\w-]/i.test(s)).flatMap(s => inspect(s.replace(/var\(--[a-z0-9-]+\)|--[a-z][a-z0-9-]*/gi, ' '), where, 'script string').filter(f => f.type !== 'repeated hyphens' || !/^[\w-]+$/.test(s)));
}
