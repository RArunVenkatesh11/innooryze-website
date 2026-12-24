import {policies,policyPaths} from './content/policies.mjs';
import {resolveIndexable} from './config/environment.mjs';
export const site = {
  name: 'InnooRyze',
  // Registered entity, as published on the approved Privacy Policy and Terms & Conditions.
  legalName: 'INNOVATION MULTIVERSE TECHNOLOGY PRIVATE LIMITED',
  // Mirrors visible positioning (/about, Growth Systems, Experience, AI Agents). Keep in step with that copy.
  description: 'InnooRyze is a Growth Systems, MarTech and AI consulting and product company that designs and builds customer experiences, connected customer technology, AI agents and digital products.',
  // Service coverage, NOT office locations. Must match the visible statement on /about; validate.mjs checks.
  serviceRegions: [
   {type: 'Country', name: 'United States', label: 'US'},
   {type: 'Country', name: 'United Kingdom', label: 'UK'},
   {type: 'Place', name: 'Asia-Pacific (APAC)', label: 'APAC'},
   {type: 'Country', name: 'Singapore', label: 'Singapore'},
   {type: 'Country', name: 'Japan', label: 'Japan'},
   {type: 'Country', name: 'Malaysia', label: 'Malaysia'},
   {type: 'Country', name: 'India', label: 'India'}
  ],
  url: process.env.SITE_URL || 'https://innooryze.com',
  // Fail-safe: indexable only when the build can prove it is production. See src/config/environment.mjs.
  indexable: resolveIndexable(),
  email: 'enquiry@innooryze.com',
  // brand-logo.png is the approved trademark wordmark; brand-symbol.png is the approved standalone OO symbol.
  logo: '/assets/brand/brand-logo.png',
  logoSize: [3290,719],
  symbol: '/assets/brand/brand-symbol.png',
  // Rendered derivatives of the same approved artwork, sized for display (the masters above stay unchanged
  // and remain the Organization/social logo). The wordmark is shown at most 215px wide.
  logoDisplay: {src:'/assets/brand/brand-logo-494.png', srcset:'/assets/brand/brand-logo-247.png 1x, /assets/brand/brand-logo-494.png 2x, /assets/brand/brand-logo-741.png 3x', size:[494,108]},
  icon: '/assets/brand/brand-symbol-192.png',
  // Verified public contact details. Nothing here is inferred; there is no second office or phone number.
  contact: {
    street: '11/1, 1st Floor Krishnarayapuram Thoatta Saalaigal, Chettipalayam, Coimbatore South',
    // The registered address exactly as it is published, line by line.
    addressLines: ['11/1, 1st Floor Krishnarayapuram Thoatta Saalaigal,','Chettipalayam,','Coimbatore South,','Coimbatore-641201,','Tamil Nadu,','India'],
    locality: 'Coimbatore',
    region: 'Tamil Nadu',
    postalCode: '641201',
    country: 'India',
    countryCode: 'IN',
    phone: '+91 80156 20896',
    phoneUri: 'tel:+918015620896',
    shortLocation: 'Coimbatore, Tamil Nadu, India'
  },
  assessmentUrl: 'https://assessment.innooryze.com/',
  tagline: 'Innovate. Integrate. Elevate.',
  socials: {linkedin:process.env.SOCIAL_LINKEDIN_URL || 'https://in.linkedin.com/company/innooryze',x:process.env.SOCIAL_X_URL || 'https://x.com/innooryze',instagram:process.env.SOCIAL_INSTAGRAM_URL || 'https://www.instagram.com/innooryze'},
  policies: {privacy:process.env.PRIVACY_POLICY_URL || (policies.some(p=>p.key==='privacy')?policyPaths.privacy:''),cookies:process.env.COOKIE_POLICY_URL || (policies.some(p=>p.key==='cookies')?policyPaths.cookies:''),terms:process.env.TERMS_URL || (policies.some(p=>p.key==='terms')?policyPaths.terms:'')},
  analyticsId: process.env.ANALYTICS_ID || ''
};
export const services = [
  {slug:'experience-design-enablement', metaTitle:'Website, Portal & Customer Experience Design', serviceType:['Experience design','Custom SaaS'], name:'Experience Design & Enablement', short:'Experience', number:'001', phrase:'Experiences that bring people closer.', description:'Design and build connected customer experiences, websites, portals, business applications and custom SaaS around the people who use them.', eyebrow:'START WITH PEOPLE', areas:['Customer journey strategy','Websites & digital applications','UX, UI & content experiences','Personalization & optimization'], output:'A clearer journey, a purposeful experience and the design and engineering to bring it to life.', link:'Technology makes the experience possible. Intelligence makes it more relevant.', adjacent:1},
  {slug:'martech-consulting-enablement', metaTitle:'MarTech Consulting, CRM & Marketing Automation', serviceType:['MarTech consulting','CRM consulting','CRM implementation','Marketing automation'], name:'MarTech Consulting & Enablement', short:'Technology', number:'002', phrase:'Make your technology work together.', description:'Assess, architect, implement and integrate the CRM, marketing automation and MarTech platforms behind customer engagement.', eyebrow:'CONNECT THE SYSTEM', areas:['MarTech assessment & architecture','Platform implementation & integration','CRM & marketing automation','Campaigns, journeys & optimization'], output:'A connected marketing ecosystem with clear ownership, useful workflows and platforms your teams can put to work.', link:'Experience gives technology its purpose. Intelligence guides what happens next.', adjacent:2},
  {slug:'data-intelligence-activation', metaTitle:'CDP Consulting & Customer Data Activation', serviceType:['Customer data platform (CDP) consulting','Customer data activation','Identity resolution'], name:'Data Intelligence & Activation', short:'Intelligence', number:'003', phrase:'From customer data to a useful next step.', description:'Unify, understand and activate customer data through CDP strategy, segmentation, audience activation, analytics and measurement.', eyebrow:'TURN SIGNALS INTO ACTION', areas:['Customer data & CDP consulting','Data quality & identity','Analytics, measurement & segmentation','Personalization & activation'], output:'Trusted customer context, a shared way to measure progress and intelligence that informs real decisions.', link:'Technology connects the data. Experience is where its value becomes visible.', adjacent:0}
];
export const products = [
  {slug:'leadryze-ai',name:'LeadRyze AI',category:'FLAGSHIP AI LEAD DESK',status:'Available',description:'A buyer asks about a rollout across three markets. LeadRyze AI asks about timing, captures the requirements and passes the details to your CRM so sales can follow up.',href:'/products/leadryze-ai'},
  {slug:'imma',name:'IMMA',category:'INTELLIGENT MARKETING MATURITY ASSESSMENT',status:'Available',description:'Where is your marketing falling short? Answer questions about your team, technology and data. IMMA gives you a score and a plan for what to improve first.',href:'/products/imma'},
  {slug:'siteryze',name:'SiteRyze',category:'PRODUCT ROADMAP',status:'Planned',description:'Ask SiteRyze to update a product page. It would prepare the changes in your content management system and send a preview for approval.'},
  {slug:'marketing-agent',name:'Marketing agent',category:'PRODUCT ROADMAP',status:'Planned',description:'Start with a campaign brief. The agent would draft email and social copy for review, then bring the results together after launch.'}
];
// LeadRyze CRM: an owned product with no dedicated route and no approved status, pricing or feature list.
export const leadryzeCrm = {name:'LeadRyze CRM',label:'Built by InnooRyze',description:'Keep enquiries, customer details and follow-ups in one place.',distinction:'LeadRyze CRM is a separate product. LeadRyze AI is the agent that handles the first conversation.',anchor:'/products#leadryze-crm',enquiry:'/contact?interest=LeadRyze%20CRM'};
// Ideas Hub articles: one module each under src/content/articles/. `articles` is the published list, newest first.
export {articles} from './content/articles/index.mjs';
// Client logos are trimmed to their own ink box, so one display box gives all three equal optical scale.
// `scale` normalises by area rather than height: these lockups run from 2.85:1 to 5.30:1, and matching
// heights alone would let the widest mark dominate the row. See docs/ASSET_REGISTER.md.
const clientLogo = (file, width, scale, name) => ({src:'/assets/images/work/logos/' + file, width, height:120, scale, alt:name + ' logo'});

export const work = [
 {slug:'dynalektric',name:'Dynalektric',title:'Engineering expertise. A clearer digital experience.',
  metaTitle:'Dynalektric: Industrial Website & RFQ Journey',
  type:'Experience Design & Enablement',categories:['Website Experience'],featured:true,
  logo:clientLogo('dynalektric-logo-trimmed.png',441,.88,'Dynalektric'),
  image:'asset:dynalektric-screen.webp',alt:'The live Dynalektric website with its industrial engineering and manufacturing homepage',
  industry:'Industrial electrical manufacturing',
  description:'Website strategy, UX, design, development and SEO improvement for an industrial electrical manufacturer, with a product architecture and RFQ enquiry journey.',
  url:'https://dynalektric.com/',related:0},

 {slug:'qualtura',name:'Qualtura',title:'A clearer presence. Connected to the enquiry.',
  metaTitle:'Qualtura: Website Experience & Zoho Integration',
  type:'Experience Design & Enablement',categories:['Website Experience','MarTech'],featured:true,
  logo:clientLogo('qualtura-logo-trimmed.png',636,.73,'Qualtura'),
  // The homepage capture is the work itself, so it is shown complete in the case body rather than
  // cropped behind a hero. This case intentionally uses a text hero.
  heroMedia:false,mediaStage:true,stageLabel:'QUALTURA / WEBSITE EXPERIENCE',
  image:'asset:qualtura-screen.webp',alt:'The live Qualtura website homepage, introducing the business and its services',
  industry:'Digital marketing and growth',
  description:'Website experience, design and responsive development across approximately six pages, with the enquiry journey connected to Zoho.',
  url:'https://qualtura.com/',related:0,relatedAlso:1},

 {slug:'treffer-technologies',name:'Treffer Technologies',title:'Connecting the platforms behind customer engagement.',
  metaTitle:'Treffer Technologies: CRM & MarTech Enablement',
  type:'MarTech / CRM Enablement',categories:['MarTech','CRM'],featured:true,
  logo:clientLogo('treffer-technologies-logo-transparent.png',342,1,'Treffer Technologies'),
  industry:'Technology',
  description:'CRM strategy, MarTech strategy and enablement, shaping a connected operating direction for customer engagement.',
  related:1},

 // Published anonymously at the owner's instruction. No client name, logo, screenshot or outbound URL.
 {slug:'industrial-valve',route:'industrial-valve-digital-experience',name:'US Industrial Valve Manufacturer',
  title:'A digital experience for industrial flow control.',
  metaTitle:'US Industrial Valve Digital Experience',
  type:'Industrial Digital Experience',categories:['Website Experience'],status:'In Progress',
  image:'asset:industrial-valve-screen.webp',alt:'A digital-experience concept for an industrial valve portfolio, with industry pathways beside a product-led homepage',
  industry:'Industrial valves and flow control',
  description:'A clearer, more credible digital experience for a specialist industrial valve portfolio, built around technical buyers and the applications the products serve.',
  related:0},

 {slug:'imma',metaTitle:'Building IMMA: Marketing Maturity Assessment',title:'A clearer starting point for marketing growth.',name:'IMMA',type:'InnooRyze product',categories:['Website Experience','Data','AI'],image:'asset:imma-screen.png',alt:'The live IMMA assessment showing business-model selection for B2B and B2C organizations',description:'How InnooRyze designed and built IMMA, a live marketing maturity assessment, from verified sign-in and structured questions to scores, recommendations and a roadmap.',challenge:'Decision-makers often sense that their marketing foundations need attention without knowing where to start. The opportunity was a structured, self-service assessment that respects business context and turns answers into a practical starting point, rather than another generic questionnaire.',approach:'We designed IMMA as a guided journey. It begins with business context: a B2B or B2C starting point and a few details about the business. The user then selects the areas to assess and works through one structured set of questions at a time, scoring current practice and adding notes where useful. Questions, scoring and results were designed together, so the answers lead directly to the outcome the user sees.',built:'A live web application with a verified entry point. Before the assessment begins, users confirm their email address with a one-time code. The flow then moves from business context to area selection, structured questions and results, with progress kept in the browser so a reload does not lose the work.',extraChapters:[['Results and Next Steps','The results experience brings together an overall score, a maturity level, category-wise results, recommendations and a roadmap, so the user leaves with a view of where they stand and what to prioritize. From there, users can choose to book a consultation with InnooRyze through Zoho Bookings, where they enter their booking details directly.']],technology:'IMMA runs as an InnooRyze-hosted web application with an InnooRyze-controlled PostgreSQL data layer for assessment records. Microsoft 365, through Microsoft Graph, handles email verification and transactional email. The consultation step hands off to Zoho Bookings; assessment answers and results are not transferred to it.',outcome:'IMMA is live and publicly available. Quantified business outcomes have not been published.'}];

work.forEach(w=>{w.campaign={
 'dynalektric':{src:'asset:dynalektric-project.webp',alt:'A technician assembling electrical components in the Dynalektric film'},
 'qualtura':{src:'asset:qualtura-project.webp',alt:'The Qualtura website homepage as delivered'},
 'treffer-technologies':{name:'optical-patterns',alt:'Illustrative optical patterns across a measuring instrument, representing connected intelligence'},
 'industrial-valve':{src:'asset:industrial-valve-project.webp',alt:'A precision-machined flanged industrial valve assembly, lit in a studio'}
}[w.slug]||null;});

// interest: the Contact enquiry area the detail page's CTA preselects (/contact?interest=<exact option label>).
export const platforms = [
  {name:'Salesforce',metaTitle:'Salesforce CRM Consulting & Adoption',slug:'salesforce',image:'/assets/platforms/salesforce-logo.svg',group:'CRM & customer engagement',interest:'MarTech Consulting & Enablement',metaDescription:'Salesforce CRM consulting that starts with the handoff between marketing, sales and service: record ownership, connected systems and everyday team adoption.'},
  // The owner confirmed on 24 December 2026 that InnooRyze is a Zoho partner. No tier, badge or certification is claimed.
  {name:'Zoho',metaTitle:'Zoho CRM Consulting & Implementation',slug:'zoho',image:'/assets/platforms/zoho-logo.webp',group:'CRM, marketing & service',interest:'MarTech Consulting & Enablement',partnerNote:'InnooRyze is a Zoho partner. The Zoho logo is a registered trademark of Zoho Corporation.',metaDescription:'Zoho consulting for CRM, marketing and service: a sales process people follow, connected website enquiries, clean records and support after the first launch.'},
  {name:'Adobe',metaTitle:'Adobe Experience & Marketing Consulting',slug:'adobe',image:'/assets/platforms/adobe-logo.png',group:'Digital experience & marketing',interest:'Growth Systems',metaDescription:'Adobe digital experience and marketing work that starts with a real customer journey, clear publishing responsibilities and a well-scoped first release.'},
  {name:'Braze',metaTitle:'Braze Customer Engagement Consulting',slug:'braze',image:'/assets/platforms/braze-logo.svg',group:'Customer engagement',interest:'MarTech Consulting & Enablement',metaDescription:'Braze customer engagement built around one lifecycle moment: audience, events, consent and timing, with a review rhythm that improves journeys after launch.'},
  {name:'Segment',metaTitle:'Segment CDP & Customer Data Consulting',slug:'segment',image:'/assets/platforms/segment-logo.svg',group:'Customer data',interest:'Data Intelligence & Activation',metaDescription:'Segment customer data work that starts with the use case: consistent event definitions, deliberate identity and consent decisions, and a tested activation path.'}
];
export const interests = ['Growth Systems','Experience Design & Enablement','MarTech Consulting & Enablement','Data Intelligence & Activation','AI Agents & Automation','LeadRyze AI','LeadRyze CRM','IMMA','Partnership','Other'];
