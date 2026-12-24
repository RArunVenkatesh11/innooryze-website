import {siteAssets,homeFilm} from '../src/config/siteAssets.mjs';
import {scopePageAssets} from './page-assets.mjs';
import {guardHover} from './hover-guard.mjs';
import {compact,viewportFallback} from './compact-css.mjs';
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {leadryzeCrm,site,services,articles,work,platforms} from '../src/site.mjs';
import {allArticles,isPublished,previewRelease,previewDate,awaitingRelease} from '../src/content/articles/index.mjs';
import {authorSchema} from '../src/content/authors.mjs';
import {analytics,analyticsCsp} from '../src/config/analytics.mjs';
import {redirects} from '../src/redirects.mjs';
import {distExclusions,excludedPaths} from '../src/config/distExclusions.mjs';
import {securityHeaders} from '../src/config/headers.mjs';
import {browserContactConfig} from '../src/config/contact.mjs';
import {describeEnvironment} from '../src/config/environment.mjs';
import {policies,policyPaths} from '../src/content/policies.mjs';
import {apacheConfig,redirectPage} from './deployment.mjs';
import {layout,esc,pageHero} from '../src/components/layout.mjs';
import {answers} from '../src/content/answers.mjs';import {faqs} from '../src/content/faqs.mjs';
import {policyPage} from '../src/components/policy.mjs';import {home} from '../src/pages/home.mjs';import * as inner from '../src/pages/inner.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
// dist is the release output. The local article release preview builds to its own ignored folder (.preview-release)
// so a provisional preview never replaces the tracked production snapshot. The build empties its output folder, so
// only these two names are accepted.
const outName=process.env.SITE_OUT||'dist';
if(!['dist','.preview-release'].includes(outName))throw Error('SITE_OUT must be dist or .preview-release');
if(previewRelease!==(outName==='.preview-release'))throw Error('The article release preview (IDEAS_PREVIEW=release) builds only to .preview-release, and only it does');
const out=path.resolve(root,outName);
if(path.relative(root,out)!==outName||fs.realpathSync(root)!==root)throw Error('Unexpected build directory');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
// Source masters and superseded iterations stay in public/ but never reach the release. Every entry is
// verified below, after rendering, so nothing can be dropped while something still references it.
const publicRoot=path.join(root,'public');
for(const {path:p} of distExclusions)if(!fs.existsSync(path.join(publicRoot,p.slice(1))))throw Error('distExclusions lists a file that no longer exists: '+p+' — remove the entry');
const excludedFromDist=[];
// An unreleased article's image folder is prepared before approval; nothing in it ships until the article is public.
const draftImageFolders=allArticles.filter(a=>!isPublished(a)).map(a=>a.image.src.replace(/[^/]+$/,''));
fs.cpSync(publicRoot,out,{recursive:true,filter:src=>{
 if(['singapore.mp4','singapore.jpg'].includes(path.basename(src)))return false;
 const web='/'+path.relative(publicRoot,src).split(path.sep).join('/');
 if(excludedPaths.has(web)){excludedFromDist.push(web);return false;}
 // Compare with a trailing slash so the folder itself is skipped too, not only its files.
 if(draftImageFolders.some(folder=>(web+'/').startsWith(folder)))return false;
 return true;
}});
// The ownership manifest records an unreleased article's images in advance; the shipped copy lists only what ships.
{const manifest=path.join(out,'assets/licenses/image-ownership.json');if(fs.existsSync(manifest)&&draftImageFolders.length){const entries=JSON.parse(fs.readFileSync(manifest,'utf8'));fs.writeFileSync(manifest,JSON.stringify(entries.filter(e=>!draftImageFolders.some(folder=>e.file.startsWith(folder))),null,2)+'\n');}}
fs.writeFileSync(path.join(out,'media-config.js'),'export const homeFilm = '+JSON.stringify(homeFilm)+';\n');
fs.writeFileSync(path.join(out,'contact-config.js'),'export const contactConfig = '+JSON.stringify(browserContactConfig())+';'+String.fromCharCode(10));
fs.writeFileSync(path.join(out,'analytics-config.js'),'export const analyticsConfig = '+JSON.stringify({googleTagId:analytics.googleTagId,measuredHosts:analytics.measuredHosts,consentVersion:analytics.consentVersion,storageKey:analytics.storageKey,debugKey:analytics.debugKey})+';\n');
let base=fs.readFileSync(path.join(root,'src/styles/base.css'),'utf8');
for(const [from,to] of Object.entries({'#e1fa42':'#00d4df','#eef1e8':'#edf4f4','#f8f9f4':'#f7f7f3','#151714':'#11191b','#1e211b':'#142326','#2c3126':'#213438','#525b45':'#3f6267','#c9d2c1':'#c4dcdf','#d9ded2':'#d4e2e3','#b8beb2':'#b7c9cb','#434a3b':'#2e494e','#a2ae97':'#91b3b7','#4a4d46':'#415a5d','#464a40':'#38545a','#f9fbf6':'#f7fbfb','#e8eddf':'#e3eef0','#dce1d4':'#d2e2e4','#d2ddc4':'#c0dade','#f5f6eff5':'#f3f8f8f5'}))base=base.split(from).join(to);
fs.writeFileSync(path.join(out,'style.css'),compact(viewportFallback(guardHover(`:root{--home-hero-backdrop:url("${siteAssets['/'].background}");--home-film-poster:url("${siteAssets['/'].images[0].src}")}\n`+base+'\n'+fs.readFileSync(path.join(root,'src/styles/phase1.css'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/styles/phase2.css'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/styles/refinements.css'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/styles/phase3.css'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/styles/enhance.css'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/styles/evidence.css'),'utf8')))));
const pages=[];
const add=(route,title,description,body,options={})=>pages.push({path:route,title:`${title} | InnooRyze`,description,body,...options});
add('/','MarTech Consulting, CRM & AI Agents for Growth','InnooRyze designs websites, connects CRM, MarTech and customer data, and builds AI agents, so enquiries reach the right person. US, UK, APAC and India.',home(),{theme:'homepage'});
add('/growth-systems','Growth Systems: CX, MarTech & Data Consulting','What a growth system is, what it connects and where it breaks: customer experience design, CRM and MarTech implementation, and customer data activation.',inner.growthPage(),{interest:'Growth Systems',crumb:'Growth Systems',schema:[{'@type':'Service','@id':site.url+'/growth-systems#service',name:'Growth Systems',url:site.url+'/growth-systems',description:'Customer experience, MarTech and data intelligence work better together. We design, build, implement, integrate and improve the systems behind customer growth.',provider:{'@id':`${site.url}/#organization`},isRelatedTo:services.map(x=>({'@id':site.url+'/growth-systems/'+x.slug+'#service'}))}]});
for(const s of services)add('/growth-systems/'+s.slug,s.metaTitle||s.name,s.description,inner.servicePage(s),{interest:s.name,crumb:s.name,schema:[{'@type':'Service','@id':site.url+'/growth-systems/'+s.slug+'#service',name:s.name,url:site.url+'/growth-systems/'+s.slug,description:s.description,serviceType:s.serviceType,provider:{'@id':`${site.url}/#organization`},isRelatedTo:{'@id':site.url+'/growth-systems#service'}}]});
add('/ai-agents','AI Agent Development & Automation Consulting','Custom AI agent development and AI automation consulting: agents that work in your CRM, APIs and workflows, with people in control. Compare chatbots, copilots and agents.',inner.agentsPage(),{interest:'AI Agents & Automation',crumb:'AI Agents & Automation',schema:[{'@type':'Service','@id':site.url+'/ai-agents#service',name:'AI Agents & Automation',url:site.url+'/ai-agents',description:'Practical AI agents and intelligent applications for business, connected to your knowledge, CRM, APIs and workflows. Built to move real work forward.',serviceType:['AI agent development','AI automation consulting','Business process automation'],provider:{'@id':`${site.url}/#organization`}}]});
add('/products','Our Products: AI Agents & Business Systems','Explore LeadRyze AI for sales enquiries, LeadRyze CRM for follow-up and IMMA for marketing assessment. See what’s planned for SiteRyze and marketing teams.',inner.productsPage(),{crumb:'Our Products'});
add('/products/leadryze-ai','LeadRyze AI: AI Lead Qualification Agent','LeadRyze AI answers buyers, qualifies enquiries, captures leads, helps book meetings and connects with CRM. See how it compares with a contact form.',inner.leadPage(),{interest:'LeadRyze AI',crumb:'LeadRyze AI',schema:[{'@type':'SoftwareApplication','@id':site.url+'/products/leadryze-ai#software',name:'LeadRyze AI',url:site.url+'/products/leadryze-ai',description:'LeadRyze AI answers buyers, qualifies enquiries, captures leads, helps book meetings and connects with CRM.',applicationCategory:'BusinessApplication',featureList:['Understand products and business knowledge','Answer buyer questions in context','Qualify enquiries and capture leads','Help buyers book a meeting','Connect with CRM workflows'],publisher:{'@id':`${site.url}/#organization`}}]});
add('/products/imma','IMMA: Marketing Maturity Assessment','IMMA is a live marketing maturity assessment from InnooRyze. Get an overall score, maturity level, category-wise results, recommendations and a roadmap.',inner.immaPage(),{interest:'IMMA',crumb:'IMMA',schema:[{'@type':'WebApplication','@id':site.url+'/products/imma#software',name:'IMMA',alternateName:'Intelligent Marketing Maturity Assessment',url:site.url+'/products/imma',description:'IMMA is a live marketing maturity assessment from InnooRyze. Get an overall score, maturity level, category-wise results, recommendations and a roadmap.',applicationCategory:'BusinessApplication',featureList:['Overall score','Maturity level','Category-wise results','Recommendations','Roadmap'],publisher:{'@id':`${site.url}/#organization`}}]});
add('/work','Website, CRM & MarTech Case Studies','Client work and case studies from InnooRyze across customer experience, CRM and MarTech, with clear context and outcomes we can substantiate.',inner.workPage(),{crumb:'Our Work'});
for(const w of work)add('/work/'+(w.route||w.slug),w.metaTitle||w.name+': '+w.title,w.description,inner.casePage(w),{crumb:w.name});
add('/ideas-hub','Ideas Hub: Experience, MarTech, Data & AI','Perspectives, articles and guides on customer experience, marketing technology, data intelligence and practical AI.',inner.ideasPage(),{crumb:'Ideas Hub'});
// Published articles only (src/content/articles). seoTitle/metaDescription are optional; the visible title and summary
// are the default. lastmod is the article's own substantive update date, never build time.
for(const a of articles)add('/ideas-hub/'+a.slug,a.seoTitle||a.title,a.metaDescription||a.summary,inner.articlePage(a),{type:'article',crumb:a.title.replace(/\.$/,''),socialImage:a.image.src,lastmod:a.updated,schema:[{'@type':'Article',headline:a.title,description:a.summary,datePublished:a.published,dateModified:a.updated,image:new URL(a.image.src,site.url).href,author:a.author?authorSchema(a.author):{'@id':`${site.url}/#organization`},publisher:{'@id':`${site.url}/#organization`},articleSection:a.category,mainEntityOfPage:new URL('/ideas-hub/'+a.slug,site.url).href}]});
add('/about','About InnooRyze: Growth Systems, MarTech & AI','InnooRyze is a Growth Systems, MarTech and AI consulting and product company working with businesses across the US, UK, APAC and India.',inner.aboutPage(),{crumb:'About'});
add('/contact','Contact InnooRyze: Start a Conversation','Talk with InnooRyze about customer experience, MarTech and CRM, customer data, AI agents and automation, LeadRyze AI or IMMA.',inner.contactPage(),{closingCta:false,crumb:'Contact'});
add('/platforms','CRM, CDP & Marketing Platform Consulting','Platform-agnostic consulting and implementation across CRM, marketing automation, customer data, digital experience and analytics, including our LeadRyze CRM.',inner.platformsPage(),{interest:'MarTech Consulting & Enablement',crumb:'Platform Expertise'});
for(const p of platforms)add('/platforms/'+p.slug,p.metaTitle,p.metaDescription,inner.platformsPage(p),{interest:p.interest,crumb:p.name});
add('/website-to-crm-check','Website to CRM Check: Find Lost Enquiries','Are website leads missing from your CRM? Answer 12 questions, run the test for each one and see where enquiries stop. No sign-up, nothing stored.',inner.enquiryCheckPage(),{interest:'MarTech Consulting & Enablement',crumb:'Website to CRM Check'});
add('/credits','Visual Credits','Sources for the original imagery, film, sound and brand assets used by InnooRyze.',inner.creditsPage(),{closingCta:false,indexable:false});
for(const policy of policies){
 if(!policyPaths[policy.key]||!new RegExp('^[0-9]{4}-[0-9]{2}-[0-9]{2}$').test(policy.approvedOn)||!new RegExp('^[0-9]{4}-[0-9]{2}-[0-9]{2}$').test(policy.effectiveIso)||!policy.sections?.length)throw Error('Policy requires a valid key, both dates and approved sections');
 if(policy.sections.some(s=>!s.heading||!s.blocks?.length))throw Error('Every policy section needs a heading and approved content');
 add(policyPaths[policy.key],policy.title,policy.description,policyPage(policy),{closingCta:false});
}
for(const page of pages){const filename=path.join(out,page.path==='/'?'index.html':page.path.slice(1)+'/index.html');fs.mkdirSync(path.dirname(filename),{recursive:true});fs.writeFileSync(filename,layout(scopePageAssets(page,site.url)));}
fs.writeFileSync(path.join(out,'404.html'),layout(scopePageAssets({path:'/404',title:'Page not found | InnooRyze',description:'Explore the InnooRyze website.',body:inner.notFound(),closingCta:false,indexable:false,ownUrl:false},site.url)));
// A preview build disallows everything and deliberately advertises no sitemap; sitemap.xml is still
// written so the artifact keeps the same shape, but nothing points a crawler at it.
fs.writeFileSync(path.join(out,'robots.txt'),site.indexable?`User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n');
fs.writeFileSync(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p=>p.indexable!==false).map(p=>`<url><loc>${new URL(p.path,site.url).href}</loc>${p.lastmod?`<lastmod>${p.lastmod}</lastmod>`:''}</url>`).join('')}</urlset>`);
// llms.txt: a plain-language index for AI assistants, generated from the same pages as the sitemap. Only
// canonical, indexable routes and their published titles/descriptions; nothing that is not on the site.
{const NL=String.fromCharCode(10);const idx=pages.filter(p=>p.indexable!==false);
 const section=(label,test,extra=[])=>{const list=idx.filter(p=>test(p.path));return list.length?['## '+label,'',...list.map(p=>'- ['+p.title.replace(' | InnooRyze','')+']('+new URL(p.path,site.url).href+'): '+p.description),...extra,'']:[];};
 // LeadRyze CRM has no route of its own; it is described on /products, where this anchor points.
 const crm='- ['+leadryzeCrm.name+']('+new URL(leadryzeCrm.anchor,site.url).href+'): '+leadryzeCrm.label+'. '+leadryzeCrm.description+' '+leadryzeCrm.distinction;
 fs.writeFileSync(path.join(out,'llms.txt'),['# '+site.name,'','> '+site.description,'',
  'InnooRyze works with businesses across the US, UK, APAC and India, including Singapore, Japan and Malaysia. Company address: '+site.contact.addressLines.join(' ')+'. Contact: '+site.email+'.','',
  ...section('Growth Systems',p=>p.startsWith('/growth-systems')),...section('AI Agents & Automation',p=>p==='/ai-agents'),
  ...section('Products',p=>p.startsWith('/products'),[crm]),...section('Client work and case studies',p=>p.startsWith('/work')),
  ...section('Ideas Hub',p=>p.startsWith('/ideas-hub')),...section('Tools',p=>p==='/website-to-crm-check'),...section('Platforms',p=>p.startsWith('/platforms')),
  ...section('Company',p=>['/','/about','/contact','/privacy-policy','/terms-and-conditions'].includes(p)),
  // The same questions and answers the pages show, so an assistant can quote them with their source page.
  '## Common questions','',...Object.entries(answers).flatMap(([route,a])=>['### '+a.question,'',a.answer,'','Source: '+new URL(route,site.url).href,'']),...faqs['/'].flatMap(([q,a])=>['### '+q,'',a,'','Source: '+site.url,''])].join(NL));}
for(const [from,to] of Object.entries(redirects)){const file=path.join(out,from.slice(1),'index.html');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,redirectPage(from,to,site.url,site.indexable));}
fs.writeFileSync(path.join(out,'_redirects'),Object.entries(redirects).map(([from,to])=>from+' '+to+' 301!\n'+from+'/ '+to+' 301!').join('\n')+'\n');
fs.writeFileSync(path.join(out,'_headers'),'/*'+String.fromCharCode(10)+securityHeaders().map(([k,v])=>'  '+k+': '+v).join(String.fromCharCode(10))+String.fromCharCode(10));
fs.writeFileSync(path.join(out,'.htaccess'),apacheConfig(pages.map(p=>p.path),securityHeaders()));
// The release preview keeps its route list beside the tracked one, so scripts/routes.json always describes dist.
fs.writeFileSync(path.join(root,previewRelease?'.preview-release-routes.json':'scripts/routes.json'),JSON.stringify(pages.map(({path,title})=>({path,title})),null,2));
// An excluded asset must be genuinely unused. Scan everything the release actually serves — rendered
// pages, the stylesheet, browser modules, licence records and the routing files — and fail loudly if any
// of them still names a file we just withheld. This is what stops the exclusion list going stale and
// silently breaking a page later.
{
 const served=[];
 const collect=dir=>{for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const full=path.join(dir,entry.name);
  if(entry.isDirectory())collect(full);
  else if(/\.(html|css|js|json|xml|txt)$/i.test(entry.name)||['_headers','_redirects','.htaccess'].includes(entry.name))served.push(full);
 }};
 collect(out);
 let haystack='';for(const file of served)haystack+=fs.readFileSync(file,'utf8')+'\n';
 const leaked=[...new Set(excludedFromDist)].filter(web=>haystack.includes(web));
 if(leaked.length)throw Error('Excluded asset is still referenced by the build: '+leaked.join(', ')+' — remove it from src/config/distExclusions.mjs');
 const missing=distExclusions.filter(x=>!excludedFromDist.includes(x.path));
 if(missing.length)throw Error('distExclusions entries never matched a file: '+missing.map(x=>x.path).join(', '));
}
const env=describeEnvironment();
console.log(`${env.indexable?'INDEXABLE':'NOINDEX'} (${env.source}) · withheld ${excludedFromDist.length} unreferenced source/iteration files · Built ${pages.length} complete, statically rendered routes.`);
const held=allArticles.filter(a=>!isPublished(a));
console.log(`Ideas Hub: ${allArticles.length-held.length} public article(s)${previewRelease?` (RELEASE PREVIEW: candidates shown on provisional date ${previewDate}, output ${outName})`:''}; ${held.length} held back: ${held.map(a=>a.slug+' ['+a.status+(a.authorId&&!a.authorApproved?', undated: authorApproved and the date are set at release':'')+']').join(', ')||'none'}.`);
if(awaitingRelease)console.log(`PREPARED RELEASE: some articles are dated ${awaitingRelease}. Upload this build on that day (Singapore), not earlier.`);
