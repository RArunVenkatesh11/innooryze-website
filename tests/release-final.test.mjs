// Final pre-release corrections (December 2026): readable dimmed animation states, the Ideas Hub hero WebP and distinct platform descriptions.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {platforms} from '../src/site.mjs';
import {siteAssets} from '../src/config/siteAssets.mjs';

const read = file => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const css = read('src/styles/phase3.css');

test('homepage connected lines dim their text by colour, not by fading the whole line', () => {
  const app = read('public/app.js');
  assert.doesNotMatch(app, /line\.style\.opacity/);
  assert.match(app, /line\.style\.setProperty\("--emphasis"/);
  assert.match(css, /\.connected-line strong\{color:#557179;color:color-mix\(in srgb,#11191b calc\(\(var\(--emphasis\) - \.45\) \/ \.55 \* 100%\),#557179\)/);
  assert.match(css, /\.connected-line>span\{color:#49707d\}/);
  // Decorative parts keep the original fade.
  assert.match(css, /\.connected-line>i,\.connected-line:before,\.connected-line:after\{opacity:var\(--emphasis\)/);
});

test('AI Agents steps not yet reached keep full opacity and readable muted text', () => {
  assert.match(css, /\.workflow-steps li\{opacity:1\}/);
  assert.match(css, /\.workflow-steps li:not\(\.done\):not\(\.running\) strong\{color:#557179\}/);
  assert.match(css, /\.workflow-steps li:not\(\.done\):not\(\.running\) \.step-check\{color:#4a7077;/);
});

test('the Ideas Hub hero is the same 1800x1013 artwork as WebP; the JPEG stays the social image', () => {
  const hero = siteAssets['/ideas-hub'].images.find(image => image.key === 'ideas-hub-hero');
  assert.equal(hero.src, '/assets/images/ideas-hub/ideas-hub-hero.webp');
  assert.deepEqual(hero.dimensions, [1800, 1013]);
  assert.equal(siteAssets['/ideas-hub'].social, '/assets/images/ideas-hub/ideas-hub-hero.jpg');
  const webp = fs.readFileSync(new URL('../public/assets/images/ideas-hub/ideas-hub-hero.webp', import.meta.url));
  assert.equal(webp.subarray(0, 4).toString(), 'RIFF');
  assert.equal(webp.subarray(8, 12).toString(), 'WEBP');
  assert.ok(webp.length < 150000, `hero WebP is ${webp.length} bytes`);
  // The hero keeps eager loading and high fetch priority through pageHero.
  assert.match(read('src/components/layout.mjs'), /editorialImage\(media,\{eager:true,sizes:'100vw'\}\)/);
});

test('each platform page has its own useful description, without certification or partnership claims', () => {
  const descriptions = platforms.map(p => p.metaDescription);
  assert.equal(new Set(descriptions).size, platforms.length);
  for (const p of platforms) {
    assert.ok(p.metaDescription.startsWith(p.name + ' '), p.slug);
    assert.ok(p.metaDescription.length >= 120 && p.metaDescription.length <= 160, `${p.slug}: ${p.metaDescription.length}`);
    assert.doesNotMatch(p.metaDescription, /certif|partner|official|award|guarantee/i);
    assert.doesNotMatch(p.metaDescription, /behind your growth system/);
  }
  const build = read('scripts/build.mjs');
  assert.match(build, /add\('\/platforms\/'\+p\.slug,p\.name\+' Platform Expertise',p\.metaDescription,/);
  assert.match(build, /'Platform-agnostic consulting and implementation across CRM, marketing automation, customer data, digital experience and analytics, including our LeadRyze CRM\.'/);
});
