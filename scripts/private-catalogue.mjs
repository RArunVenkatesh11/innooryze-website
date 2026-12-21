// Reads the private article catalogue, when it is present on this machine, so checks can prove that nothing from it
// reached the repository or a build. The catalogue lives outside the repository (default: IR-Private-Catalogue two
// folders above it; override with IR_PRIVATE_CATALOGUE). A clean public checkout has no catalogue: callers skip the
// comparison and say so. Nothing here is imported by the site build, and no private text is ever written anywhere.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const catalogueDir = path.resolve(process.env.IR_PRIVATE_CATALOGUE || path.join(root, '..', '..', 'IR-Private-Catalogue'));
const sha = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

export function loadPrivateCatalogue() {
 const dir = path.join(catalogueDir, 'articles');
 if (!fs.existsSync(dir)) return null;
 const entries = [];
 for (const slug of fs.readdirSync(dir)) {
  const folder = path.join(dir, slug), titles = new Set(), hashes = [];
  const json = path.join(folder, 'article.json');
  if (fs.existsSync(json)) { const a = JSON.parse(fs.readFileSync(json, 'utf8')); for (const t of [a.title, a.seoTitle?.replace(/ \| InnooRyze$/, ''), a.planningTitle]) if (t) titles.add(t); }
  const draft = path.join(folder, 'previous-local-draft.mjs');
  if (fs.existsSync(draft)) for (const m of fs.readFileSync(draft, 'utf8').matchAll(/^ (?:title|seoTitle): '([^']+)'/gm)) titles.add(m[1]);
  const images = path.join(folder, 'images');
  if (fs.existsSync(images)) for (const f of fs.readdirSync(images)) hashes.push(sha(path.join(images, f)));
  entries.push({slug, titles: [...titles], hashes});
 }
 return entries;
}
export const fileHash = sha;
