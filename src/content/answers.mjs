// Direct answers to the questions buyers ask before they choose an approach: a short answer that stands on its own, then a
// comparison. One per page, keyed by route, about that page's own subject. General guidance only: no client facts, prices,
// timings or results. `after` is an optional internal link. See docs/SEO_STRATEGY.md (Questions and answers).
export const answers = {
 '/growth-systems': {
  question: 'What is a growth system?',
  answer: 'A growth system is the set of connected experiences, platforms, data and people that turns interest into customers and keeps them. It includes the website, the CRM, marketing automation, customer data and the rules for who acts next. The parts are often good on their own. Growth stalls in the gaps between them.',
  caption: 'The parts of a growth system',
  columns: ['Part', 'What it covers', 'What you notice when it is weak'],
  rows: [
   ['Experience', 'Websites, portals, apps and content that people use', 'Visitors leave, or ask for information the site already has'],
   ['Technology', 'CRM, marketing automation and the integrations between them', 'Teams copy data by hand and enquiries go missing'],
   ['Data intelligence', 'Customer profiles, segments, measurement and activation', 'Reports disagree and campaigns reach the wrong people'],
   ['AI agents', 'Routine work done inside rules your team sets', 'Skilled people spend the day on repeat questions and updates']
  ]
 },
 '/growth-systems/experience-design-enablement': {
  question: 'Should you improve your website or rebuild it?',
  answer: 'Improve the website when the structure and platform still suit the business and the problems sit in a few journeys, such as an enquiry form or a product page. Rebuild when the structure, content model or platform stops your team from fixing those journeys. Test one important journey first, because it usually shows which case you are in.',
  caption: 'Signs that point to improving or rebuilding',
  columns: ['Look at', 'Improve it when', 'Rebuild it when'],
  rows: [
   ['Structure', 'Buyers find the right page but hesitate there', 'Buyers cannot tell where their need belongs'],
   ['Content', 'Pages are right but unclear or out of date', 'The same facts live in many places and disagree'],
   ['Platform', 'Your team can publish without a developer', 'Every small change needs a workaround'],
   ['Connections', 'One form or integration needs repair', 'The site cannot pass data to your CRM reliably']
  ],
  after: ['/work/dynalektric', 'See the Dynalektric website project']
 },
 '/growth-systems/martech-consulting-enablement': {
  question: 'What does MarTech consulting include?',
  answer: 'MarTech consulting covers the choice, design, implementation and daily use of marketing technology: the CRM, marketing automation, customer data and analytics platforms, and the integrations between them. A good engagement starts with how a customer enquiry moves through the business. It ends when your own team can run what was built.',
  caption: 'The stages of a MarTech engagement',
  columns: ['Stage', 'The question it answers', 'What you should have at the end'],
  rows: [
   ['Assessment', 'What do we have, and what is it doing for us?', 'A list of what to keep, fix, connect or retire'],
   ['Architecture', 'Which system owns which record?', 'An agreed map of data, owners and integrations'],
   ['Selection', 'Do we need a new platform at all?', 'A decision tied to use cases, not a feature list'],
   ['Implementation', 'Does it work with real enquiries and real staff?', 'A tested CRM or automation setup with clear owners'],
   ['Adoption', 'Are people using it every day?', 'Training, support and a routine for improving it']
  ],
  after: ['/website-to-crm-check', 'Check your website to CRM path']
 },
 '/growth-systems/data-intelligence-activation': {
  question: 'Do you need a CRM, a CDP or analytics?',
  answer: 'Start with a CRM if you need to manage people, deals and follow-up. Add analytics when you need to understand behaviour and performance. Consider a customer data platform (CDP) when the same customer appears in several systems and you want to use one profile across them. Many businesses can activate customer data well before they need a CDP.',
  caption: 'CRM, marketing automation, CDP and analytics compared',
  columns: ['System', 'Its main job', 'You are ready for it when'],
  rows: [
   ['CRM', 'Keeps contacts, enquiries, deals and follow-up in one record', 'More than one person deals with the same customers'],
   ['Marketing automation', 'Sends the right message after an action or a date', 'You repeat the same follow-up by hand'],
   ['CDP', 'Joins data from many sources into one customer profile', 'Several systems hold different versions of a customer'],
   ['Analytics', 'Shows what people did and what it led to', 'You make decisions that need evidence']
  ],
  after: ['/ideas-hub/choosing-the-right-cdp-for-your-growth-stage', 'How to choose a CDP for your growth stage']
 },
 '/ai-agents': {
  question: 'Do you need a chatbot, a copilot or an AI agent?',
  answer: 'Choose a chatbot when people need answers. Choose a copilot when a colleague needs help with work they will finish themselves. Choose an AI agent when the task has clear steps, needs your systems, and can be done within limits you set. If nobody can describe the limits yet, start with a copilot.',
  caption: 'Chatbot, copilot and AI agent compared',
  columns: ['Type', 'What it does', 'Who takes the action', 'A good first use'],
  rows: [
   ['Chatbot', 'Answers questions from approved information', 'The customer', 'Explaining a delivery policy'],
   ['Copilot', 'Drafts, finds and summarises for a colleague', 'The colleague', 'Preparing a reply to a complaint'],
   ['AI agent', 'Follows a process and works in your systems', 'The agent, inside agreed limits', 'Recording a request in the CRM and offering open dates']
  ],
  after: ['/ideas-hub/ai-agents-vs-chatbots-vs-copilots', 'Give all three the same delivery request']
 },
 '/products/leadryze-ai': {
  question: 'How is an AI lead desk different from a contact form?',
  answer: 'A contact form collects details and waits for someone to read them. An AI lead desk starts the conversation: it answers the buyer from your own product knowledge, asks what your sales team needs to know, helps book a meeting and passes the enquiry to your CRM. A salesperson still owns the relationship.',
  caption: 'A contact form and LeadRyze AI compared',
  columns: ['Moment', 'Contact form', 'LeadRyze AI'],
  rows: [
   ['The buyer has a question', 'They wait for a reply', 'It answers from your product knowledge'],
   ['Sales needs details', 'Someone calls or emails to ask', 'It asks about needs and timing in the conversation'],
   ['The buyer wants to meet', 'Dates go back and forth', 'It helps them book a meeting'],
   ['The enquiry reaches sales', 'A name, an email address and a message', 'A qualified enquiry connected to your CRM workflow']
  ],
  after: ['/website-to-crm-check', 'Check what happens to your enquiries today']
 },
 '/platforms': {
  question: 'How do you choose a CRM or marketing platform?',
  answer: 'Choose a platform by testing it against two or three real customer journeys, with the people who will use it. Settle which system owns the customer record, what must connect to it and who will run it after launch. Compare products after that. A shorter list of needs gives a clearer answer than a longer list of features.',
  caption: 'What to settle before comparing platforms',
  columns: ['Settle this first', 'Why it matters'],
  rows: [
   ['The journeys it must support', 'A demonstration of your own enquiry shows more than a general tour'],
   ['The system that owns the customer record', 'Two owners means two versions of the truth'],
   ['The connections it needs', 'An integration can cost more effort than the platform itself'],
   ['The people who will run it', 'A simpler platform in daily use beats a larger one nobody maintains'],
   ['How you would leave', 'Ask how your data comes out before you put it in']
  ],
  after: ['/growth-systems/martech-consulting-enablement', 'How we approach platform work']
 },
 '/platforms/salesforce': {
  question: 'What does Salesforce consulting with InnooRyze cover?',
  answer: 'It covers the way your team wins and serves customers in Salesforce: who owns a record, which stages a deal passes through, what connects to it and how people keep it current. We can start with a review of what you already run, or help you plan a first setup around one live deal.',
  caption: 'What the Salesforce work covers',
  columns: ['Part of the work', 'What we need from you', 'What you should have at the end'],
  rows: [
   ['Review', 'Access to the current setup and the people who use it', 'A list of what to keep, fix, connect or retire'],
   ['Process design', 'One live deal or case, followed from first contact to close', 'Stages, required fields and owners the team agrees on'],
   ['Integrations', 'A list of the systems that read or write customer records', 'Tested connections, with a rule for failures and duplicates'],
   ['Migration', 'A sample of difficult records and your retention rules', 'A rehearsed import with every open deal owned'],
   ['Adoption', 'Managers who will run their meetings from Salesforce', 'A trained team and a named owner for changes']
  ],
  after: ['/growth-systems/martech-consulting-enablement', 'How we approach CRM work']
 },
 '/platforms/zoho': {
  question: 'What does Zoho consulting with InnooRyze cover?',
  answer: 'It covers planning, setting up, connecting and supporting Zoho for sales, marketing and service. InnooRyze is a Zoho partner. We agree how an enquiry should move through your team, build that process in Zoho CRM, connect your website and campaigns to it, then train the people who will use it every day.',
  caption: 'What the Zoho work covers',
  columns: ['Part of the work', 'What we need from you', 'What you should have at the end'],
  rows: [
   ['CRM setup', 'One live enquiry, followed from first message to close', 'Stages, required fields and owners the team agrees on'],
   ['Marketing', 'Your contact lists, their permissions and one campaign that matters', 'Campaigns that use the same customer record as sales'],
   ['Website and other systems', 'A list of the forms and tools that create or read records', 'Tested connections, with a rule for failures and duplicates'],
   ['Moving to Zoho', 'An export from your current system, including awkward records', 'A rehearsed import, checked before everyone switches'],
   ['Service and support', 'The people who answer customers after the sale', 'A clear handover, a trained team and an owner for changes']
  ],
  after: ['/growth-systems/martech-consulting-enablement', 'How we approach CRM and marketing automation']
 },
 '/platforms/adobe': {
  question: 'What does Adobe consulting with InnooRyze cover?',
  answer: 'It covers the products a customer journey really uses, from content in Adobe Experience Manager to campaigns in Marketo Engage or Adobe Campaign, profiles in Adobe Experience Platform and measurement in Adobe Analytics. We scope one journey first, then connect the products it needs.',
  caption: 'Which Adobe product does which job',
  columns: ['Product', 'Its job in the journey', 'What to settle before work starts'],
  rows: [
   ['Experience Manager', 'Creates, approves and publishes content', 'Who writes, who approves and which content is reused'],
   ['Marketo Engage', 'Runs lead nurturing and marketing automation', 'When a lead passes to sales, and who accepts it'],
   ['Adobe Campaign', 'Plans and sends campaigns across channels', 'Audiences, permissions and who may send'],
   ['Experience Platform', 'Brings customer data into shared profiles', 'Which identifiers and sources can be trusted'],
   ['Adobe Analytics', 'Shows how people use the experience', 'The decisions each report should support']
  ],
  after: ['/growth-systems/experience-design-enablement', 'How we design the experience first']
 },
 '/platforms/braze': {
  question: 'What does Braze consulting with InnooRyze cover?',
  answer: 'It covers the messages customers receive and everything that decides whether they should: the events, permissions, entry rules, exits and handovers behind each journey. We usually start with one lifecycle moment, such as onboarding, and prove it works, including the point where it should stop, before adding more.',
  caption: 'What the Braze work covers',
  columns: ['Part of the work', 'What we need from you', 'What you should have at the end'],
  rows: [
   ['Journey design', 'One customer moment that matters and its owner', 'Entry, exit and exclusion rules the team can explain'],
   ['Data and events', 'The systems that know what the customer did', 'A short, agreed list of events and attributes'],
   ['Permissions', 'Your consent records and the rules you follow', 'Messages that respect each customer’s choices'],
   ['Testing', 'Sample customers, including awkward cases', 'Proof that a journey stops when it should'],
   ['Handover', 'The people who will run campaigns', 'A review routine and an owner for each journey']
  ],
  after: ['/growth-systems/martech-consulting-enablement', 'How we approach marketing automation']
 },
 '/platforms/segment': {
  question: 'What does Segment consulting with InnooRyze cover?',
  answer: 'It covers how customer events are collected, named, checked and sent to the tools that use them. We agree a tracking plan, connect the sources you trust, test how identities are matched and follow one use case all the way through to a real action.',
  caption: 'What the Segment work covers',
  columns: ['Part of the work', 'What we need from you', 'What you should have at the end'],
  rows: [
   ['Tracking plan', 'The decision or experience the data should support', 'Event names, definitions and owners in one place'],
   ['Sources', 'Access to the website, app and systems that hold events', 'Connected sources with quality checks'],
   ['Identity', 'The identifiers each system uses for a customer', 'Matching rules tested on shared and duplicate records'],
   ['Destinations', 'The tools that will act on the data', 'One use case working from collection to action'],
   ['Ownership', 'Someone who can approve changes to tracking', 'A routine for adding, changing and removing events']
  ],
  after: ['/growth-systems/data-intelligence-activation', 'How we approach customer data']
 }
};
