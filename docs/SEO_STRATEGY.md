# SEO strategy

## Audience and page intent

Write for owners, founders, CMOs and marketing, CX, CRM, MarTech and digital leaders seeking useful systems and practical delivery. North America, Singapore/Southeast Asia, India and international businesses are relevant markets; this does not establish offices or justify fake city pages.

This is the real production SEO foundation for **https://innooryze.com**, not a disposable preview or a separate marketing concept. Preserve useful page intent and readable content as the site grows.

| Route | Page intent | Primary topic / natural supporting topics |
|---|---|---|
| / | Understand InnooRyze and choose the appropriate pillar | Growth Systems + AI Agents & Automation; connected experience, technology and intelligence |
| /growth-systems | Understand the connected foundation and choose a capability | Customer experience, MarTech and data working together |
| /growth-systems/experience-design-enablement | Evaluate experience strategy, design and delivery | Experience Design & Enablement; websites, apps, UX/UI, portals, journeys, personalization and conversion |
| /growth-systems/martech-consulting-enablement | Evaluate technology consulting and implementation | MarTech Consulting & Enablement; assessment, CRM, architecture, migration, integration and adoption |
| /growth-systems/data-intelligence-activation | Evaluate data foundations and practical activation | Data Intelligence & Activation; CDP, identity, segmentation, analytics and measurement |
| /ai-agents | Understand practical and custom agent development | AI Agents & Automation; knowledge, workflows, systems, human review and useful outcomes |
| /products | Our Products: give AI a job to do (Agent as a Service); available products and clearly distinguished development concepts | Our Products; LeadRyze AI, LeadRyze CRM, IMMA and the planned SiteRyze and Marketing agent (Planned, no routes) |
| /products/leadryze-ai | Evaluate the available AI lead desk | Enquiry answers, qualification, capture and CRM/sales handoff |
| /products/imma | Understand the available assessment and enter its live experience | Intelligent Marketing Maturity Assessment; technology, data, journey and capability gaps |
| /platforms | Review the approved categorized ecosystem | CRM, Marketing Automation, CDP, CMS and Analytics/BI; LeadRyze CRM first |
| /platforms/zoho | Evaluate a Zoho partner for CRM, marketing and service work | Zoho CRM consulting and implementation; website enquiries into Zoho, migration, training and support |
| /platforms/salesforce, /platforms/adobe, /platforms/braze, /platforms/segment | Explore the existing platform-specific discovery approach | Actual business use cases, scope, connections and operating considerations; no certification claims |
| /work | Find relevant delivery evidence | Approved client/project context and capability links |
| /work/dynalektric | Review the live website project | Industrial digital experience; actual scope and approved material |
| /work/treffer-technologies | Understand the confirmed engagement without unsupported detail | CRM/MarTech enablement; no invented client stack or outcomes |
| /work/industrial-valve-digital-experience | Review an anonymised in-progress industrial digital experience | Website experience; explicit In Progress status |
| /work/imma | Understand the owned product example | Marketing maturity assessment and actual product interface |
| /ideas-hub | Discover relevant original perspectives | Experience, MarTech, data and practical AI; filters derived from published article categories; every published article linked in static HTML; no indexable filter URLs |
| /ideas-hub/choosing-the-right-cdp-for-your-growth-stage | Answer how to approach a CDP choice | Business decisions, use cases and the appropriate customer-data foundation |
| /ideas-hub/why-ai-needs-human-centered-strategy | Explain a useful starting point for AI | People, context, workflows and human oversight |
| /ideas-hub/3-common-mistakes-in-martech-implementation | Help readers avoid implementation mistakes | Journey alignment, data/integration and adoption |
| /ideas-hub/composable-cdp-vs-traditional-cdp | Compare a composable (warehouse-based) CDP with an integrated CDP before a trial | Composable vs traditional CDP; data warehouse, audience activation, campaign suppression |
| /ideas-hub/website-to-crm-lead-capture | Trace website enquiries that never reach a useful CRM follow-up | Website to CRM lead capture; assignment, sales handoff, enquiry reference, duplicate prevention |
| /ideas-hub/ai-agents-vs-chatbots-vs-copilots | Decide whether a workflow needs a chatbot, a copilot or an AI agent | AI agents vs chatbots vs copilots; human oversight, authorised changes |
| /ideas-hub/crm-implementation-roadmap | Decide the order of process, records, migration and adoption work in a CRM rollout | CRM implementation roadmap; pipeline design, record ownership, migration testing, adoption |
| /ideas-hub/first-party-data-strategy | Decide which customer details to keep, where they belong and when to confirm them | First-party data strategy; customer preferences, consent, data ownership |
| /ideas-hub/ai-lead-qualification-agent | Plan or test an AI lead desk that routes enquiries and hands over a usable note | AI lead qualification; qualifying questions, routing, sales and service handover |
| /website-to-crm-check | Diagnose website leads that are missing from the CRM | Website leads not showing in the CRM; matching form submissions with CRM records; retries, ownership and reply checks. The article website-to-crm-lead-capture explains; this page tests |
| /about | Understand the company approach | Strategy through delivery, two pillars and product-building mindset |
| /contact | Begin a relevant enquiry | Growth Systems, AI agents, products and partnerships; honest delivery state |

These topics guide useful prose, not repetitive keyword insertion. The full route inventory and canonical aliases remain in SITE_ARCHITECTURE.md and scripts/routes.json.

Platform meta descriptions (December 2026): each platform detail page has its own `metaDescription` in `src/site.mjs` (platforms), written from that page's visible approach (Salesforce: the marketing, sales and service handoff; Adobe: journey, publishing responsibilities and a scoped first release; Braze: one lifecycle moment, signals, consent and a review rhythm; Segment: event definitions, identity and consent, activation). The /platforms description names the five approved categories and LeadRyze CRM. No certification, partnership or client-stack claim; Open Graph, Twitter, JSON-LD and llms.txt reuse the same text.

## Phase 3B semantic refinement

Search concepts are carried by small wording changes inside existing copy, never by new keyword blocks or
hidden text. Every visible edit stayed within ±20% of its original length (measured on rendered text), and a
before/after layout capture across ten viewports showed no heading re-wraps and no new overflow.

Concept → where it lives:

| Concept | Primary route | Carrier |
|---|---|---|
| Customer experience / CX consulting | /growth-systems/experience-design-enablement | hero, "CX STRATEGY TO IMPLEMENTATION", chapter 04 |
| Custom SaaS, business applications, digital products | experience page chapters 02–03; /products hero; /about | existing sentences |
| CRM consulting / CRM implementation / platform integration | /growth-systems/martech-consulting-enablement | hero, chapters 02–03 |
| Marketing automation, campaign operations | martech page | hero, chapter 05 |
| Customer data platform / CDP consulting | /growth-systems/data-intelligence-activation | chapter 01 |
| Customer data activation, audience activation | data page; /growth-systems panel 003 | hero, chapters 02 and 05 |
| AI agent development, AI automation consulting, business process automation | /ai-agents | custom-agents section, use-case list |
| Regions served | /about (single authoritative statement) + /about meta description | "We work with businesses across the US, UK, APAC and India, including Singapore, Japan and Malaysia." |

Regional wording describes **service coverage, never office locations**. The registered address is
unchanged. Do not add "office" language for any region unless verified.

Titles now carry search specificity the visible headings deliberately do not, e.g. "MarTech, CRM & Marketing
Automation Consulting". Every title/description claim is supported by visible copy on the same page. Service
titles live on `services[].metaTitle`; the visible H1 and Service schema name keep the approved capability
names. "Data Intelligence & Activation" is never renamed.

## Structured data (Phase 3C)

Every page carries one JSON-LD @graph. Schema may only describe what a visitor can see on the same page;
`scripts/validate-schema.mjs` enforces that on the parsed objects as part of `check:production`.

| Node | Where | Notes |
|---|---|---|
| Organization `/#organization` | every page, identical | name, legalName (INNOVATION MULTIVERSE TECHNOLOGY PRIVATE LIMITED), description, logo, email, telephone, one PostalAddress (Coimbatore, IN), ContactPoint, sameAs, **areaServed** |
| WebSite `/#website` | every page | publisher → Organization, inLanguage en |
| WebPage `<canonical>` | every page | isPartOf → WebSite |
| BreadcrumbList | every page except home | leaf name is the page's plain name (`crumb`), not its SEO title |
| Service `<canonical>#service` | /growth-systems (umbrella), the three capability pages, /ai-agents | description is the page's visible hero text; capability services `isRelatedTo` the Growth Systems umbrella |
| SoftwareApplication | /products/leadryze-ai | applicationCategory BusinessApplication; featureList = the five visible capabilities |
| WebApplication | /products/imma | the page launches the live browser assessment; /work/imma carries no product schema |
| Article | every published Ideas Hub article | author and publisher = {"@id": Organization}; published/modified dates from the article; no invented people |

**areaServed** lists United States, United Kingdom, Asia-Pacific (APAC), Singapore, Japan, Malaysia and India,
from `site.serviceRegions`. It is service coverage: there is exactly one PostalAddress (India) and no
LocalBusiness, branch or office node anywhere. The validator fails if any region is not stated on /about.

**Never added, by rule:** offers, prices, ratings, reviews, operating system, version, download counts,
FAQPage, LocalBusiness/ProfessionalService. The validator rejects each of them, and
rejects preview/localhost URLs, dangling @id references, features not visible on the page, and any mention
of the anonymised client. Each rule was proven by deliberately breaking a scratch build.

FAQPage structured data is intentionally not used. Visible FAQ content exists on the homepage, the three capability pages, /ai-agents, /products/leadryze-ai, the four platform pages and /website-to-crm-check (src/content/faqs.mjs), but FAQPage schema is not part of the approved structured-data implementation.

**llms.txt** is generated at build time from the same page list as the sitemap: site description, the
visible regional statement, and every canonical indexable page with its published title and description.
It also carries the direct answers and the homepage FAQ, each with its source page, generated from the same content modules. No separate content to maintain. Google has said that Search ignores llms.txt; it is kept for other assistants.

## Implemented technical foundation

All meaningful content is static semantic HTML. layout.mjs produces unique metadata, canonical URLs, OG/Twitter cards and Organization, WebSite and WebPage schema. Service pages add Service; articles add Article with actual content dates and organization editorial attribution. Nested BreadcrumbList entries include the parent route. Do not add ratings, reviews, pricing, addresses, certifications or outcomes without evidence.

Production origin: https://innooryze.com. Clean paths have no trailing slash except /. build:production pins that origin and indexing. The release sitemap lists every indexable canonical URL; published articles also carry <lastmod> from their own updated date (never build or deploy time), and no other URL claims one. Credits, 404 and legacy redirects are noindex and excluded. Production robots.txt allows crawling and references the same-origin sitemap. Review builds must explicitly set SITE_INDEXABLE=false.

/work/industrial-valve-digital-experience is canonical; the historical /work/maxseal and /work/max-seal URLs are preserved as permanent redirects with a noindex HTML fallback. Apache normalizes known index.html/trailing-slash forms. Every nested page has its own HTML, so direct visits and refreshes do not require a client router. Unknown paths return 404, never a successful homepage. See DEPLOYMENT.md.

The six published WordPress URLs (/contact-us, /services, /about-us and the three root-level article URLs) are also permanent one-hop redirects to their successors, preserving existing links and search equity at cut-over. After launch, submit the new sitemap in Search Console and retire the old Yoast sitemap_index.xml.

## Content and internal linking

Use one H1 and a logical H2/H3 hierarchy. Write titles/descriptions for the actual intent, not a keyword list. Use descriptive anchors and image alt text describing the image. Each article owns one image pair (its master and -800 derivative under /assets/images/ideas-hub/articles/<folder>/). The article page and every card that links to that article use that pair; check:production fails if an article image appears anywhere else or is reused as a page-owned slot. (The 24 original per-page card copies were byte-identical to the article images; they were removed from public/ and from the image-ownership record on 12 October 2026. The article hero files and their provenance entries remain.) All other page photographs stay page-owned. Change dateModified only for substantive content updates, not every build.

Homepage links introduce both pillars. Capabilities link to neighbouring capabilities, work and contact. Work links to its actual capability. Articles link to relevant services, related articles and contextual enquiries. Every new indexable route must provide useful original content. Avoid duplicate service copy, thin platform pages, shallow article batches, fake local pages and hidden SEO text. Do not hide important copy entirely inside animation.

## Article and case-study SEO

Articles use one topic-specific H1, informative H2 sections and H3s only when they add hierarchy. Keep the summary, reading time, authorship and real publication/modification dates consistent with the visible article. A named byline is an author-approved Person (name, job title, LinkedIn URL exactly as shown); the three original stories keep organizational authorship. Each article answers one audience question for one primary intent (its plan) and maps to one capability. Use Article schema only for actual articles; its image, headline, dates and canonical URL must match the page. Link to the relevant capability, a useful related article and a contextual enquiry. Avoid invented authors, artificial freshness and bulk thin articles.

Case studies use a unique client/project title and description, a clear status, factual context and substantial approved chapters. Link from Work to each case and from the case to its relevant service/product and next step. The base WebPage/BreadcrumbList schema is sufficient; do not manufacture review ratings, quantified results, testimonials, client stacks or additional structured-data claims. The anonymised industrial valve case remains In Progress. An absent proof point should be omitted rather than filled with a placeholder or keyword text. CASE_STUDY_GUIDE.md defines the factual content model.

## Performance and launch measurement

Local WOFF2 fonts, responsive WebP, mobile MP4 encodes, lazy images and selective next-scene loading reduce requests. No framework hydration or third-party runtime is required. Preserve reduced-motion and media-failure fallbacks. Actual Core Web Vitals depend on host/device conditions; no Lighthouse/field score or rankings are claimed.

After upload verify live canonical, OG, schema, redirects, robots, sitemap and true 404 responses. Submit the sitemap through the owner's search-console account. Add analytics only through an approved consent-aware adapter. Monitor landing-page intent, indexing, enquiry quality and field performance before expanding the route inventory. Run check:production on every release.

## Search and AI answers (December 2026)

Google's guidance for AI Overviews and AI Mode is that ordinary SEO applies: useful first-hand content, clear headings and crawlable pages. It asks for no special markup, AI text files or split-up content, and treats pages made for every query variation as scaled content abuse (developers.google.com/search/docs/fundamentals/ai-optimization-guide, read 23 December 2026). So this pass added answers where a buyer needs them, not pages per keyword.

- **Direct answers** (src/content/answers.mjs, components/answer.mjs): one question per page, an answer of 40 to 75 words that stands on its own, and a comparison table. One page owns each question. General guidance only; never a client fact, price, timing or result. The four platform pages say what the work covers, what we need and what the client should have at the end, within the approved capabilities; they never claim a partnership or certification.
- **Images and sharing**: every journey image has its real address in the HTML and loads natively as it nears the screen, so search engines find it without a click. Page share images declare their width and height.
- **FAQs** (src/content/faqs.mjs): 3 to 6 per page, up to 60 words each, with an optional internal link. A question appears on one page only (tests/faq-address.test.mjs).
- **Titles**: / leads with MarTech Consulting, CRM & AI Agents; the capability, platform, work and LeadRyze AI titles name what buyers search for. Visible H1s and the approved capability names are unchanged. Phrases were chosen from the wording of live search results; no search volumes were measured. Check them against Search Console query data after launch.
- **Service schema** has a serviceType for each capability, limited to words visible on that page.
- robots.txt already allows every crawler, including OAI-SearchBot, which OpenAI requires for ChatGPT search answers.
