# Content guide

## Legal pages

/privacy-policy and /terms-and-conditions carry approved legal wording transferred verbatim from the live InnooRyze pages. Treat src/content/policies.mjs as a transcript, not copy to edit: never reword, condense, reorder or "tidy" a clause, and never add a compliance statement, jurisdiction, retention period or liability term that is not on the approved source. Change the approved source first, then re-transfer. Only structure is ours — the live pages mark section headings up as `<h5>`, which becomes `<h2>` here, and loose list items become real lists. tests/policies.test.mjs fails if sections, numbering, dates, the registered entity or the contents anchors are lost.

## Search wording (Phase 3B)

Search terms are introduced by refining existing sentences, never by adding keyword lists, hidden text or new
sections. Keep a replacement within about ±20% of the original length so the approved layout does not move,
and check display headings (H1/H2) for new wrapping before changing them — the three capability H2s were left
alone for that reason, and the discipline name went into the eyebrow instead.

Regional positioning: one authoritative statement on /about — "We work with businesses across the US, UK,
APAC and India, including Singapore, Japan and Malaysia." It describes coverage, not offices. Do not repeat
geographies across every page.

## Voice

Write with clear thinking and useful specifics. Explain what InnooRyze designs, builds, connects and improves, for whom and with what next step. Keep headlines direct. Avoid inflated claims, generic transformation language, endless lists and keyword stuffing. Exact pillar/capability names and approved expressions are in CLAUDE.md.

Growth Systems connects Experience Design & Enablement, MarTech Consulting & Enablement and Data Intelligence & Activation. AI Agents & Automation includes custom workflows; people stay in control. Product-building and hands-on delivery are part of the company story. Do not reduce the business to a digital marketing agency. Use approved expressions selectively, not as repeated boilerplate.

## Confirmed facts

| Subject | Safe statement | Do not infer |
|---|---|---|
| LeadRyze AI | Available AI lead desk; qualification, capture, CRM and sales handoff | Metrics, guarantees, prices or unconfirmed vendor integrations |
| IMMA | Live Intelligent Marketing Maturity Assessment; assessment.innooryze.com. Owner-confirmed: B2B or B2C starting point, business details, one-time email verification (Microsoft 365 / Graph) before the assessment, selected areas and structured questions; results show an overall score, maturity level, category-wise results, recommendations and a roadmap, with an optional Zoho Bookings consultation. Hosted on InnooRyze-controlled infrastructure with an InnooRyze-controlled PostgreSQL database | Adoption results, invented customer quotes, a downloadable report, AI scoring claims, benchmarks, certifications or integrations |
| Roadmap | ON THE ROADMAP: SiteRyze (01) and Marketing agent (02), both Planned, with the approved Phase 2 descriptions (“would prepare”, “would draft”). Owner-approved 21 December 2026; the earlier campaign automation, brand/social content and performance intelligence entries were retired | Commercial availability, pricing, launch dates, customers, or product detail pages |
| Dynalektric | Live website; strategy, UX/IA, design, development, responsive/enquiry experience | Revenue/conversion uplift or invented stack |
| Treffer Technologies | Real CRM/MarTech enablement client | Specific stack, deliverables, outcomes, quotes or approved client logo |
| US Industrial Valve Manufacturer (anonymised) | Website experience build In Progress | Completion, results, or any identifying detail |
| LeadRyze CRM | Built by InnooRyze; first CRM platform entry; text wordmark approved; one-sentence description on /products and llms.txt (src/site.mjs leadryzeCrm), stated as separate from LeadRyze AI | Availability, pricing, features or equivalence with LeadRyze AI |
| Platforms | Five-category owner-approved taxonomy in CLAUDE.md and platform-catalog.mjs | Certification, partnership, client stacks or additional expertise beyond this approval |
| About | Two pillars, strategy through delivery, product mindset and international relevance | Staff names, headcount, founding dates or offices not supplied |

CampAIgn Genie, BrandGenie and InsightGenie are concept names in the brief. The public roadmap uses SiteRyze and the descriptive label Marketing agent; do not publish the other concept names unless naming changes are approved.

Contact: enquiry@innooryze.com. Confirmed socials: https://in.linkedin.com/company/innooryze, https://x.com/innooryze and https://www.instagram.com/innooryze. Facebook is omitted by instruction. The Contact form sends enquiries through the Apps Script backend (docs/CONTACT_INTEGRATION.md). Its thank-you copy is "THANK YOU. / Your message is with us. / We’ll review your enquiry and get back to you shortly." The line "A confirmation will be sent to your email shortly." appears only when the backend has queued the acknowledgement (emails are sent in the background after capture, so the site never says an email has already been sent). Never claim receipt without `captured: true` from the backend.

## Articles and conversion

Articles live in src/content/articles/: one module per article, listed once in index.mjs (the registry). The repository is public, so it holds only articles that are live or prepared for the next release. Every other draft lives in the **private catalogue** outside the repository (by default IR-Private-Catalogue, two folders above the project; override with IR_PRIVATE_CATALOGUE). Never copy a private draft, its slug, title or images into the repository, a test, a commit or a build. When the catalogue is present, `npm run check` and `npm test` prove that none of its slugs, titles or image files appear in the repository or in anything served; a clean public checkout builds without it and says the comparison was skipped.

**Fields:** slug; status (`published`, `release-candidate` or `draft`); title (the visible H1); seoTitle and metaDescription (search title without the brand suffix, which the layout appends once, and description; both also feed llms.txt); category (exactly one of AI & Agents, Customer Experience, MarTech, Data & Intelligence); type (the visible format label, such as Guide, Buying guide or Investigation); summary; tags (three to five lowercase hyphenated topics, never displayed, used to pick related articles; reuse an existing tag when two articles really share a subject); published/updated (published articles only); authorId, authorApproved and releaseOrder (named bylines); image (the article's own WebP; its -800 derivative sits beside it), imageSize when not 1600x1067, imageAlt, imageBrief, imageCredit (provenance shown on Visual Credits once public); primaryCapability (experience-design-enablement, martech-consulting-enablement, data-intelligence-activation or ai-agents: the closing capability link and the enquiry interest it pre-selects); searchIntent; plan (never rendered: primary topic, the audience questions it answers, primary and supporting entities, cluster role and an overlap note); and the body.

**Body formats.** The three original stories keep their established `sections` (legacy [heading, html] or {heading, body}). Phase 1 V3 articles use typed `blocks`: paragraph, heading (with its stored id section-0, section-1 and so on, so fragment links survive edits), subheading, list, quote, note ({label, text}) and table (first row is the header). Block text is plain text with Markdown links: [anchor](https://source) opens in a new tab; [anchor](/path) is an internal link. Paragraphs before the first heading are the opening. Keep each article's approved structure; do not flatten different formats into one layout.

**Editorial presentation** (Phase 1 V3 preferences). Use the existing article template, fonts, link and table-of-contents styles. Quotes, examples, answers and notes are ordinary paragraphs: a note leads with its bold label, then a line break and the words. Never add a coloured bar beside a quote, a shaded or tinted box, a decorative panel, an inset shadow or a pseudo-element that does the same. Keep real tables. Keep all writing free of em dashes and double hyphens (see Editorial punctuation below). A named byline appears at the top ("By Name", linking to #author-bio) and closes the article after the last paragraph with the author's name, job title and LinkedIn link, exactly as recorded in src/content/authors.mjs. Never derive a profile URL from a name, and never assign a name retrospectively to the three original stories.

**Links between articles** use [[slug|anchor text]] (sections) and become links only while the target is public; until then they render as plain text, so write the sentence to read naturally either way. Never link, conditionally or otherwise, to an article that exists only in the private catalogue: write the anchor as plain text until that article is in the repository.

**Ideas Hub filters** are always All, AI & Agents, Customer Experience, MarTech, Data & Intelligence, in that order. A topic with no public story keeps its filter and shows the existing empty-state note.

**Release states.** A `release-candidate` has its approved structure, byline, tags and images in the repository, but no dates and `authorApproved: false`. Normal and production builds hold it back completely: no route, card, related card, sitemap entry, llms.txt line, schema, title or image (its image folder is withheld from dist). `npm run preview:release` builds the site as it will look once the candidates are published, into .preview-release (ignored by Git, always noindex, never deployed) on a provisional date (IDEAS_PREVIEW_DATE=YYYY-MM-DD, default today in Singapore), validates it and serves it at http://127.0.0.1:4174. The preview refuses to run on an indexable build.

**Releasing an article.** Only after its author has approved the final text, claims, title, job title, LinkedIn link and named attribution: set status 'published', authorApproved: true, and the actual deployment date (Singapore time) as both published and updated. Then npm run build:production, npm test and npm run check:production. The build fails if a published article has an unapproved byline, a missing or future date, a missing image or a strict link to an unreleased article. A date alone never schedules anything: a static site changes only when a reviewed build is deployed. If deployment slips to another day, correct the date before the build. Change updated only for substantive edits; it drives the visible "Updated" date, Article dateModified and sitemap lastmod. Never change a date to imply freshness. To bring the next story in from the private catalogue, add it as a release-candidate module with its two WebP files, then follow the same steps.

**Selection rules.** The Ideas Hub lists every public article, newest publication date first; on the same day a later releaseOrder is newer; registry order breaks any remaining tie. The homepage shows the newest three. "Another perspective." on every article shows up to three other public stories: the newest sharing an exact tag, then the newest in the same category, then the newest remaining, displayed newest first, never itself or a duplicate. Every build recomputes them, so older articles pick up new releases. Three cards use the full editorial row; two keep the original related pair layout.

**Article Schema.** Article author is the approved Person (name, job title and LinkedIn URL, exactly as the visible byline) for a named byline, otherwise the InnooRyze Organization; publisher is always the Organization. Headline, dates and image match the page.

**Editorial punctuation.** Public copy uses full stops, commas, colons or parentheses rather than em dashes, sentence en dashes, horizontal bars or double hyphens; browser titles use a colon inside the title and a pipe only before the brand. Grammatical hyphens (first-party, end-to-end, human-in-the-loop) are correct. `npm run check` inspects every served title, meta and social field, alt/aria/title attribute, visible text, JSON-LD prose, llms.txt and browser-module string (scripts/editorial-check.mjs); URLs, code and CSS custom properties are never inspected. An approved legal or client-quotation literal that must keep such a character is listed in EXCEPTIONS there with its reason.

CTAs may invite a conversation, discuss a relevant capability or explore a product. Use the approved Ready to Ryze? / Let's Talk language where appropriate. The email fallback button must describe email preparation, not automatic submission.

## Accuracy and approvals

Preserve the actual status of work/products. Separate fictional demonstration data from genuine proof. Document conceptual photography; it does not depict staff or clients. Add policy entries only after approved text is supplied. Keep licensing provenance with media. Read CASE_STUDY_GUIDE.md and ASSET_REGISTER.md before changing proof points.
