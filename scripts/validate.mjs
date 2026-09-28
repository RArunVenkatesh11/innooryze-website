import {siteAssets,homeFilm} from '../src/config/siteAssets.mjs';
import {platformCategories,featuredPlatforms} from '../src/content/platform-catalog.mjs';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {redirects} from '../src/redirects.mjs';
import {policies} from '../src/content/policies.mjs';
import {excludedPaths,distExclusions} from '../src/config/distExclusions.mjs';
import {vercelJson} from './vercel-config.mjs';
import {validateStructuredData} from './validate-schema.mjs';
import {site} from '../src/site.mjs';
import {contact,contactCsp} from '../src/config/contact.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist'), origin='https://innooryze.com';
const routes=JSON.parse(fs.readFileSync(path.join(root,'scripts/routes.json'),'utf8'));
const titles=new Set(),descriptions=new Set(),production=process.argv.includes('--production');
const pageFile=route=>path.join(dist,route==='/'?'index.html':route.slice(1)+'/index.html');
const localFile=url=>{const clean=decodeURIComponent(url.split(/[?#]/)[0]);return path.extname(clean)?path.join(dist,clean.slice(1)):pageFile(clean);};
const read=file=>fs.readFileSync(file,'utf8');
let linkCount=0;
for(const route of routes){
 const html=read(pageFile(route.path));
 const title=html.match(/<title>(.*?)<\/title>/)?.[1],description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,route.path+' must have one H1');
 assert.ok(title&&!titles.has(title),'Unique title '+route.path);titles.add(title);
 assert.ok(description&&!descriptions.has(description),'Unique description '+route.path);descriptions.add(description);
 for(const token of ['rel="canonical"','property="og:title"','property="og:description"','property="og:url"','property="og:image"','name="twitter:card"','name="viewport"'])assert.ok(html.includes(token),route.path+' missing '+token);
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
 if(production){
  const canonical=new URL(route.path,origin).href;
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`),'Canonical '+route.path);
  assert.ok(html.includes(`property="og:url" content="${canonical}"`),'OG URL '+route.path);
  assert.match(html,new RegExp(`name="robots" content="${route.path==='/credits'?'noindex':'index'},follow"`),'Indexability '+route.path);
  const social=html.match(/property="og:image" content="([^"]+)"/)[1];
  assert.equal(new URL(social).origin,origin);assert.ok(fs.existsSync(localFile(new URL(social).pathname)));
  assert.equal(graph.find(x=>x['@type']==='WebPage').url,canonical);
  for(const type of ['Organization','WebSite'])assert.equal(graph.find(x=>x['@type']===type).url,origin);
  if(route.path.split('/').length>2){const crumbs=graph.find(x=>x['@type']==='BreadcrumbList').itemListElement;assert.equal(crumbs.length,3,route.path+' parent breadcrumb');assert.equal(crumbs.at(-1).item,canonical);}
 }
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,'Duplicate IDs '+route.path);
 for(const match of html.matchAll(/(?:href|src|data-src)="([^" ]+)"/g)){
  const href=match[1];if(href.startsWith('#')){assert.ok(ids.includes(href.slice(1)),route.path+' broken anchor '+href);continue;}
  if(!href.startsWith('/'))continue;assert.ok(fs.existsSync(localFile(href)),route.path+' missing '+href);linkCount++;
  const anchor=href.split('#')[1];if(anchor&&!path.extname(href.split('#')[0]))assert.ok(read(localFile(href)).includes(`id="${anchor}"`),route.path+' broken cross-page anchor '+href);
 }
 for(const img of html.matchAll(/<img\b[^>]*>/g))assert.match(img[0],/alt="[^"]*"/,route.path+' image without alt');
 for(const set of html.matchAll(/(?:srcset|data-srcset)="([^"]+)"/g))for(const item of set[1].split(','))assert.ok(fs.existsSync(localFile(item.trim().split(' ')[0])),'Missing responsive image');
}
const files=fs.readdirSync(dist,{recursive:true}).filter(f=>fs.statSync(path.join(dist,f)).isFile());
for(const f of files.filter(f=>/\.(html|css|js|json|xml|txt|md)$/.test(f)||['.htaccess','_headers','_redirects'].includes(f))){
 const text=read(path.join(dist,f));
 assert.ok(!/localhost|127\.0\.0\.1|chatgpt\.site|\b[A-Z]:[\\/]|file:\/\/|\.codex[\\/]|Astra preview/i.test(text),'Local/preview dependency in '+f);
 if(f.endsWith('.css'))for(const m of text.matchAll(/url\(['"]?(\/assets\/[^)'" ]+)/g))assert.ok(fs.existsSync(localFile(m[1])),'Missing CSS asset '+m[1]);
 if(f.endsWith('.js'))for(const m of text.matchAll(/(?:from\s*|import\s*)['"](\.\.?\/[^'"]+)['"]/g))assert.ok(fs.existsSync(path.resolve(dist,path.dirname(f),m[1])),'Missing JS import '+m[1]);
}
assert.equal(routes.length,27+policies.length);
const sitemap=read(path.join(dist,'sitemap.xml'));
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,routes.length-1);assert.equal(urls.length,new Set(urls).size);
if(production){assert.deepEqual(urls,routes.filter(r=>r.path!=='/credits').map(r=>new URL(r.path,origin).href));assert.equal(read(path.join(dist,'robots.txt')),`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);}
assert.match(read(path.join(dist,'404.html')),/name="robots" content="noindex,(no)?follow"/);
{const nf=read(path.join(dist,'404.html'));assert.ok(!nf.includes('rel="canonical"'),'404.html must not declare a canonical URL');assert.ok(!nf.includes('property="og:url"'),'404.html must not declare og:url');assert.ok(!nf.includes(origin+'/404'),'404.html must not reference a synthetic /404 URL');const g=JSON.parse(nf.split('<script type="application/ld+json">')[1].split('</script>')[0])['@graph'];assert.ok(!g.some(n=>['WebPage','BreadcrumbList'].includes(n['@type'])),'404.html must not carry WebPage or BreadcrumbList schema');}
for(const [from,to] of Object.entries(redirects)){const html=read(pageFile(from));assert.ok(/noindex,(no)?follow/.test(html));assert.ok(html.includes(`href="${new URL(to,origin).href}"`));assert.ok(fs.existsSync(pageFile(to)));}
assert.ok(read(path.join(dist,'.htaccess')).includes('ErrorDocument 404 /404.html'));
// Apache hosts that append a slash to physical directories (/about -> /about/, e.g. BigRock cPanel) would
// loop against the clean-URL canonical redirect (/about/ -> /about). DirectorySlash Off must precede the
// rewrite block, exactly once, alongside RewriteOptions AllowNoSlash.
{const ht=read(path.join(dist,'.htaccess'));const block='<IfModule mod_dir.c>\n  DirectorySlash Off\n</IfModule>';
 assert.equal(ht.split('DirectorySlash Off').length-1,1,'.htaccess must emit DirectorySlash Off exactly once');
 assert.ok(ht.indexOf('ErrorDocument 404 /404.html')<ht.indexOf(block)&&ht.indexOf(block)<ht.indexOf('<IfModule mod_rewrite.c>'),'.htaccess must turn DirectorySlash off after ErrorDocument and before mod_rewrite');
 assert.ok(ht.includes('RewriteOptions AllowNoSlash'),'.htaccess must keep RewriteOptions AllowNoSlash');
 // Canonical host (tested live on BigRock): HTTP and www go to https://innooryze.com in one hop, and the
 // AutoSSL/ACME challenge path is exempted first so certificate renewal is never redirected.
 const acme='RewriteRule ^\\.well-known/acme-challenge/ - [END]';
 const canonical='  RewriteCond %{HTTPS} !=on [OR]\n  RewriteCond %{HTTP_HOST} ^www\\.innooryze\\.com$ [NC]\n  RewriteRule ^ https://innooryze.com%{REQUEST_URI} [R=301,END]';
 assert.equal(ht.split(canonical).length-1,1,'.htaccess must emit the HTTP/www canonical redirect to https://innooryze.com exactly once');
 assert.ok(ht.includes(acme)&&ht.indexOf(acme)<ht.indexOf(canonical),'.htaccess must exempt the ACME challenge before the canonical redirect');
 assert.ok(ht.indexOf('RewriteOptions AllowNoSlash')<ht.indexOf(acme)&&ht.indexOf(canonical)<ht.indexOf('RewriteRule ^work/maxseal'),'.htaccess canonical-host rules must sit between RewriteOptions and the route rules');}
for(const scene of ['global-city','digital-connection','business-collaboration','data-intelligence','human-machine','human-craft'])for(const size of ['','-mobile'])assert.ok(fs.existsSync(localFile(`${homeFilm.base}${scene}${size}.mp4`)));
assert.ok(fs.existsSync(localFile(homeFilm.audio)));
assert.equal((read(pageFile('/')).match(/class="editorial-item/g)||[]).length,3);
const owned=new Map(),sectionOwners=new Map();for(const [route,scope] of Object.entries(siteAssets)){
 for(const slot of scope.images)for(const image of [slot.src,...(slot.srcset?slot.srcset.split(',').map(s=>s.trim().split(' ')[0]):[])]){
  assert.ok(fs.existsSync(localFile(image)),'Missing owned image '+image);
  const section=route+'#'+slot.key;
  if(sectionOwners.has(image))assert.equal(sectionOwners.get(image),section,'Image shared by separate sections '+image);else sectionOwners.set(image,section);
  if(owned.has(image))assert.equal(owned.get(image),route,'Image shared by unrelated pages '+image);else owned.set(image,route);
 }
 for(const image of [scope.social,scope.background].filter(Boolean)){
  assert.ok(fs.existsSync(localFile(image)),'Missing page-owned social/background image '+image);
  if(owned.has(image))assert.equal(owned.get(image),route,'Shared social/background image '+image);else owned.set(image,route);
 }
}
for(const route of routes)assert.ok(!read(pageFile(route.path)).includes('asset:'),'Unresolved logical asset token');
const homepage=read(pageFile('/'));
assert.deepEqual([...homepage.matchAll(/class="expertise-block" data-platform="([^"]+)"/g)].map(m=>m[1]),featuredPlatforms);
const directory=read(pageFile('/platforms'));
for(const group of platformCategories){assert.ok(directory.includes('id="'+group.id+'"'));for(const slug of group.items)assert.ok(directory.includes('data-platform="'+slug+'"'));}
assert.ok(directory.indexOf('data-platform="leadryze-crm"')<directory.indexOf('data-platform="salesforce"'));
console.log(owned.size+' page-owned image variants and five homepage platforms verified.');
console.log(`Validated ${routes.length} canonical routes, ${linkCount} internal links/assets, ${urls.length} sitemap URLs, schema, headings, media and production portability.`);
// --- deployment configuration -------------------------------------------------------------------
// vercel.json is generated from src/config + src/redirects. If it has drifted, the deployed headers and
// redirects no longer match the release, so the build is not shippable.
{
 const committed=path.join(root,'vercel.json');
 assert.ok(fs.existsSync(committed),'vercel.json is missing; run npm run sync:vercel');
 assert.equal(read(committed),vercelJson(),'vercel.json is out of sync; run npm run sync:vercel');
 const cfg=JSON.parse(read(committed));
 for(const key of ['X-Content-Type-Options','Referrer-Policy','X-Frame-Options','Permissions-Policy','Strict-Transport-Security','Content-Security-Policy'])
  assert.ok(cfg.headers[0].headers.some(h=>h.key===key),'vercel.json missing header '+key);
 const csp=cfg.headers[0].headers.find(h=>h.key==='Content-Security-Policy').value;
 assert.ok(!/unsafe-inline/.test(csp.split('script-src')[1].split(';')[0]),'script-src must not allow unsafe-inline');
 assert.ok(!/unsafe-eval/.test(csp),'CSP must not allow unsafe-eval');
 // every alias redirects permanently, in one hop, and never to itself
 for(const [from,to] of Object.entries(redirects)){
  for(const source of [from,from+'/']){
   const rule=cfg.redirects.find(r=>r.source===source);
   assert.ok(rule,'vercel.json missing redirect for '+source);
   assert.equal(rule.permanent,true,'redirect must be permanent: '+source);
   assert.equal(rule.destination,to);
   assert.ok(!Object.keys(redirects).includes(rule.destination),'redirect chain via '+rule.destination);
  }
 }
 assert.ok(cfg.redirects.some(r=>r.has?.some(h=>h.type==='host'&&h.value.startsWith('www.'))),'vercel.json missing the www canonical redirect');
 // Vercel is staging only: every Vercel response carries X-Robots-Tag noindex, and the self-hosted adapters never do.
 assert.ok(cfg.headers.some(rule=>rule.source==='/(.*)'&&rule.headers.some(h=>h.key==='X-Robots-Tag'&&h.value==='noindex, nofollow')),'vercel.json must send X-Robots-Tag: noindex, nofollow');
 for(const file of ['_headers','.htaccess'])assert.ok(!/X-Robots-Tag/i.test(read(path.join(dist,file))),file+' must not carry X-Robots-Tag (self-hosted production stays indexable)');
}

// --- deployment adapter parity ---------------------------------------------------------------------
// dist/ is host-agnostic; each host reads its own adapter. All three must carry the same security
// headers, or a change made for one host silently leaves another unprotected.
{
 const headers=fs.existsSync(path.join(root,'vercel.json'))?JSON.parse(read(path.join(root,'vercel.json'))).headers[0].headers.map(h=>h.key):[];
 const netlify=read(path.join(dist,'_headers'));
 const apache=read(path.join(dist,'.htaccess'));
 for(const key of headers){
  assert.ok(netlify.includes(key),'_headers is missing '+key+' (adapter parity)');
  assert.ok(apache.includes(key),'.htaccess is missing '+key+' (adapter parity)');
 }
 // the build output itself must stay free of host-specific configuration
 assert.ok(!fs.existsSync(path.join(dist,'vercel.json')),'vercel.json must not ship inside dist; dist stays host-agnostic');
}

// --- contact form integration -------------------------------------------------------------------
// The Contact page posts natively into a hidden iframe (see docs/CONTACT_INTEGRATION.md). Check the wiring
// the browser depends on, that no server secret ever reaches the release, and that the CSP opens exactly
// the hosts the integration needs and nothing broader.
{
 const page=read(pageFile('/contact'));
 const form=page.match(/<form class="contact-form"[^>]*>/)?.[0]||'';
 assert.ok(form.includes('action="'+contact.endpoint+'"'),'contact form must post to the Apps Script endpoint');
 assert.ok(form.includes('method="post"')&&form.includes('target="'+contact.frameName+'"')&&form.includes('accept-charset="UTF-8"'),'contact form must POST into the hidden response iframe');
 assert.ok(page.includes('<iframe name="'+contact.frameName+'"'),'contact response iframe missing');
 for(const name of ['firstname','lastname','workemail','company','role','countryregion','whatcanwehelp','message'])assert.ok(new RegExp('name="'+name+'"').test(page),'contact field '+name+' missing');
 for(const name of ['submittedfrom','referrer','utmsource','utmmedium','utmcampaign','utmcontent','utmterm','formstartedat','formsubmittedat','turnstiletoken','submissionnonce','parentorigin'])assert.ok(page.includes('<input type="hidden" name="'+name+'"'),'hidden field '+name+' missing');
 assert.ok(/<div class="form-trap" aria-hidden="true">.*?name="website" tabindex="-1"/.test(page),'honeypot must stay hidden from assistive technology and out of the tab order');
 assert.ok(page.includes('id="contact-success-template"')&&page.includes('data-turnstile'),'thank-you template or Turnstile container missing');
 const config=read(path.join(dist,'contact-config.js'));
 assert.ok(config.includes(contact.turnstileSiteKey)&&config.includes(contact.endpoint),'dist/contact-config.js missing public configuration');
 // No secret name or value pattern in anything the release serves.
 const served=[];const walk=dir=>{for(const e of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,e.name);if(e.isDirectory())walk(full);else if(/.(html|js|css|json|txt|xml)$/i.test(e.name)||['_headers','_redirects','.htaccess'].includes(e.name))served.push(full);}};walk(dist);
 for(const file of served){const text=read(file);assert.ok(!/TURNSTILE_SECRET_KEY|MS365_(TENANT_ID|CLIENT_ID|CLIENT_SECRET)|client_secret|0x4AAAAAA[A-Za-z0-9_-]*AAAAAAAA/.test(text),'secret material referenced in '+path.relative(dist,file));}
 assert.ok(!served.some(file=>/.gs$/.test(file))&&!fs.existsSync(path.join(dist,'integrations')),'backend source must not ship in dist');
 // Turnstile is loaded by script on the Contact page only, never as a static tag on any page.
 for(const route of routes)assert.ok(!read(pageFile(route.path)).includes('challenges.cloudflare.com'),'static Turnstile reference on '+route.path);
 // CSP: exact hosts, no wildcards in the directives the integration touches.
 const policy=read(path.join(dist,'_headers')).match(/Content-Security-Policy: (.*)/)[1];
 const directive=name=>policy.split('; ').find(d=>d.startsWith(name+' '))?.split(' ').slice(1)||[];
 assert.deepEqual(directive('frame-src'),["'self'",...contactCsp.frame],'frame-src must list exactly the integration hosts');
 assert.deepEqual(directive('form-action'),["'self'",'mailto:',...contactCsp.formAction],'form-action must list exactly the integration hosts');
 for(const host of contactCsp.script)assert.ok(directive('script-src').includes(host),'script-src missing '+host);
 for(const name of ['script-src','frame-src','form-action'])assert.ok(!directive(name).some(v=>v.includes('*')),name+' must not use wildcards');
 assert.ok(!/unsafe-eval/.test(policy)&&!directive('script-src').includes("'unsafe-inline'"),'CSP weakened');
 console.log('Contact integration: form wiring, hidden fields, honeypot, no secrets in dist, exact-host CSP.');
}

// --- withheld assets ------------------------------------------------------------------------------
for(const {path:p} of distExclusions)assert.ok(!fs.existsSync(localFile(p)),'Excluded asset shipped: '+p);

// --- robots + sitemap match the environment --------------------------------------------------------
// Expectation is derived from the build output itself, not from the environment this validator happens
// to run in: whatever the pages say about indexing, robots.txt must agree.
{
 const robots=read(path.join(dist,('robots.txt')));
 const homeIndexable=/name="robots" content="index,follow"/.test(read(pageFile('/')));
 if(homeIndexable){
  assert.ok(robots.startsWith('User-agent: *'+String.fromCharCode(10)+'Allow: /'),'indexable build must allow crawling');
  assert.ok(robots.includes('Sitemap: '+origin+'/sitemap.xml'),'indexable build must advertise the sitemap');
 }else{
  assert.equal(robots,'User-agent: *'+String.fromCharCode(10)+'Disallow: /'+String.fromCharCode(10),'non-indexable build must disallow everything');
  assert.ok(!/Sitemap:/i.test(robots),'a non-indexable build must not advertise a sitemap');
  for(const route of routes)assert.match(read(pageFile(route.path)),/name="robots" content="noindex,nofollow"/,'every page must be noindex,nofollow in a non-indexable build: '+route.path);
 }
 for(const loc of urls){
  const p=new URL(loc).pathname;
  assert.ok(routes.some(r=>r.path===p),'sitemap lists a non-canonical route '+p);
  assert.ok(!Object.keys(redirects).includes(p),'sitemap lists a redirect alias '+p);
  assert.notEqual(p,'/credits','sitemap must exclude /credits');
  assert.ok(!new RegExp('localhost|127[.]0[.]0[.]1|vercel[.]app').test(loc),'non-production origin in sitemap '+loc);
 }
}

{const r=validateStructuredData({routes,read,pageFile,origin,production,site});console.log(`Structured data: ${r.pages} pages, ${r.ids} @id nodes, references resolved, claims supported by visible content.`);}
if(process.argv.includes('--http')){
 const base=process.env.QA_ORIGIN||'http://127.0.0.1:4173';
 for(const route of routes)for(const suffix of ['',...(route.path==='/'?[]:['/','/index.html'])]){const response=await fetch(base+route.path+suffix);assert.equal(response.status,200,route.path+suffix);assert.ok((await response.text()).includes(route.title));}
 for(const [from,to] of Object.entries(redirects))for(const suffix of ['','/','/index.html']){const response=await fetch(base+from+suffix,{redirect:'manual'});assert.equal(response.status,301);assert.equal(response.headers.get('location'),to);}
 assert.equal((await fetch(base+'/not-a-route')).status,404);
 for(const media of ['/assets/video/home-hero-film-global-city.mp4','/assets/audio/progress-pulse.mp3']){const response=await fetch(base+media,{headers:{Range:'bytes=0-1023'}});assert.equal(response.status,206);assert.equal((await response.arrayBuffer()).byteLength,1024);}
 console.log('HTTP: routes, directory/index refreshes, legacy 301 redirects, true 404 and video/audio byte ranges passed.');
}
