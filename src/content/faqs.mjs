// FAQ content keyed by route: [question, answer, optional [href, label]]. Plain text only; the visible FAQ section renders
// it as-is. The first three on each capability page and on AI Agents & Automation are the approved originals. No FAQ
// structured data is emitted (see docs/SEO_STRATEGY.md).
export const faqs = {
 '/growth-systems/experience-design-enablement': [
  ['What is experience design and enablement?', 'Experience design looks at how customers and users move through a digital journey, while enablement turns that experience into something teams can operate and improve. This can include websites, portals, applications, content journeys and the technology behind them.'],
  ['Can an existing website or digital journey be improved without replacing everything?', 'Yes. In many cases, the right approach is to improve the experience, content structure, integrations or specific journeys while retaining parts of the existing platform that still work well.'],
  ['How do experience design, CRM and MarTech work together?', 'The experience is what the customer sees and does. CRM and MarTech provide the data, workflows and engagement capabilities behind that experience. Connecting them helps create more consistent and useful customer journeys.'],
  ['Do you design and build, or only design?', 'Both. InnooRyze designs the journey and the interface, then builds and connects it. Dynalektric covered strategy, UX, design, development and SEO improvement. Qualtura covered design, responsive development and a Zoho enquiry integration.', ['/work', 'See the client work']],
  ['What should a B2B website do besides look good?', 'It should help a buyer find the right product or service, answer the questions that decide a shortlist, and pass a complete enquiry to the right person. If the enquiry stops at an inbox, the website has done only part of its job.', ['/website-to-crm-check', 'Check your enquiry path']]
 ],
 '/growth-systems/martech-consulting-enablement': [
  ['What does a MarTech consulting partner help with?', 'A MarTech consulting partner helps assess the current technology stack, define the right architecture, implement and integrate platforms, and improve how marketing and customer teams use technology in day-to-day operations.'],
  ['Can InnooRyze work with an existing CRM and marketing stack?', 'Yes. The work does not always require replacing existing platforms. InnooRyze can assess the current stack, identify gaps and integration needs, and improve how existing CRM, marketing automation and customer technology work together.'],
  ['When should a business optimise its MarTech stack instead of replacing it?', 'Optimisation is often the better option when the core platforms are still suitable but adoption, integrations, data flows, processes or campaign operations are limiting value. Replacement makes more sense when the platform itself no longer supports the required business or technology direction.'],
  ['Which CRM and marketing platforms does InnooRyze work with?', 'For CRM: LeadRyze CRM, which InnooRyze builds, plus Salesforce, HubSpot and Zoho. For marketing automation: Salesforce Marketing Cloud, Mailchimp, HubSpot, Zoho, Oracle Eloqua, Adobe Marketo Engage, Adobe Campaign and Braze. The platform is chosen around your needs.', ['/platforms', 'See all platforms']],
  ['Why do website enquiries go missing before they reach the CRM?', 'Usually because a field was rejected, a connection failed or a record arrived with no owner, and nobody was told. The website still shows a thank-you message, so both teams believe the enquiry was handled.', ['/website-to-crm-check', 'Find your gaps in 12 questions']]
 ],
 '/growth-systems/data-intelligence-activation': [
  ['What is customer data activation?', 'Customer data activation means turning customer data into usable audiences, insights, attributes and actions across marketing, sales and customer experiences rather than leaving the data only in reports or disconnected systems.'],
  ['Do we need a CDP to activate customer data?', 'Not always. The right approach depends on the existing CRM, marketing platforms, data sources, scale and use cases. A CDP can help when customer data needs to be unified and activated across multiple systems, but simpler architectures may be sufficient for some organisations.'],
  ['How are CRM, CDP and analytics different?', 'CRM primarily manages customer and sales relationships, a CDP is designed to unify and activate customer data across sources, and analytics tools help teams understand performance and behaviour. They can work together as part of the same customer data architecture.'],
  ['What is the difference between a composable CDP and a traditional CDP?', 'A traditional CDP stores and activates customer data in its own product. A composable CDP uses the data warehouse you already have and adds the parts you need around it. The better choice depends on your warehouse, your team and how quickly campaigns must react.', ['/ideas-hub/composable-cdp-vs-traditional-cdp', 'Compare the two with one complaint']],
  ['Where should a customer data project start?', 'Start with one decision or customer experience that better data would improve. Then define the events, profiles, consent and owners that single use case needs. Collecting everything first usually delays the first useful result.', ['/platforms/segment', 'How this works with Segment']]
 ],
 '/ai-agents': [
  ['What is an AI agent for business?', 'A business AI agent is software that can understand a goal, use approved information and tools, and complete or support tasks across business workflows with defined controls and human oversight.'],
  ['How is an AI agent different from a chatbot?', 'A chatbot mainly responds to conversations. An AI agent can go further by using business knowledge, connecting with systems and APIs, following workflows and taking approved actions rather than only returning an answer.'],
  ['Can AI agents connect with CRM, APIs and existing workflows?', 'Yes. AI agents can be designed to work with existing CRM platforms, business applications, APIs, knowledge sources and workflow tools so that AI becomes part of an existing operating process rather than a standalone interface.'],
  ['Which business process should we automate first?', 'Pick a task that happens often, follows clear steps and is easy to reverse. Recording requests, preparing draft replies and collecting details before a sales call are common first choices. Leave refunds, complaints and exceptions with people.'],
  ['How do we stop an AI agent from doing something it should not?', 'Give it access only to the systems and actions it needs, set which steps need approval, and send anything uncertain to a person. Those limits should be agreed before the agent is built and tested with real examples.', ['/ideas-hub/why-ai-needs-human-centered-strategy', 'Why AI needs human control']]
 ],
 '/': [
  ['What does InnooRyze do?', 'InnooRyze is a Growth Systems, MarTech and AI consulting and product company. It designs and builds websites and customer experiences, implements and connects CRM and marketing platforms, puts customer data to use, and builds AI agents that work inside those systems.', ['/about', 'About InnooRyze']],
  ['How is InnooRyze different from a digital marketing agency?', 'An agency usually runs campaigns. InnooRyze designs, builds and connects the systems those campaigns depend on: the website, the CRM, marketing automation, customer data and AI agents. The aim is that an enquiry reaches the right person and gets a useful reply.', ['/growth-systems', 'How Growth Systems work']],
  ['Do we have to replace our CRM or website?', 'Often not. The work starts by checking what you already have. Platforms that still suit the business stay, and the effort goes into the gaps between them.', ['/growth-systems/martech-consulting-enablement', 'MarTech Consulting & Enablement']],
  ['Which products does InnooRyze offer?', 'Two are available now. LeadRyze AI answers buyers, qualifies enquiries and connects with your CRM. IMMA is a marketing maturity assessment that gives you a score, recommendations and a roadmap. LeadRyze CRM is a separate product, built by InnooRyze.', ['/products', 'Our Products']],
  ['Where does InnooRyze work?', 'InnooRyze works with businesses across the US, UK, APAC and India, including Singapore, Japan and Malaysia. The registered address is in Coimbatore, India.', ['/contact', 'Contact InnooRyze']]
 ],
 '/products/leadryze-ai': [
  ['What is LeadRyze AI?', 'LeadRyze AI is an AI lead desk built by InnooRyze. It understands your products, answers buyers’ questions, qualifies enquiries, captures leads, helps book meetings and connects with your CRM workflow.'],
  ['Does LeadRyze AI replace the sales team?', 'No. It handles the first conversation and collects what sales needs to know. People take over for the relationship, the judgement calls and the deal.'],
  ['What is the difference between LeadRyze AI and LeadRyze CRM?', 'LeadRyze AI is the agent that handles the first conversation with a buyer. LeadRyze CRM is a separate product that keeps enquiries, customer details and follow-ups in one place.', ['/products#leadryze-crm', 'About LeadRyze CRM']],
  ['What does LeadRyze AI need from us to get started?', 'It needs your product and business knowledge, the questions sales wants answered, the rules for handing over to a person, and a decision about where enquiries should go in your CRM.', ['/contact?interest=LeadRyze%20AI', 'Talk about your setup']]
 ],
 '/platforms/salesforce': [
  ['What should be agreed before changing Salesforce?', 'Agree who owns a record at each stage, what information moves it forward and which other systems write to it. Changes to fields and automation are much easier once those three points are settled.'],
  ['Why do sales teams stop updating Salesforce?', 'Usually because the record asks for more than it gives back. Fewer required fields, clear ownership and information that helps the next call do more for adoption than another reminder.', ['/ideas-hub/3-common-mistakes-in-martech-implementation', 'Three common implementation mistakes']],
  ['Can website enquiries go straight into Salesforce?', 'Yes, and the connection should also handle failure. Keep a reference for each request, retry failed deliveries without creating duplicates and give every record an owner.', ['/website-to-crm-check', 'Check your enquiry path']]
 ],
 '/platforms/zoho': [
  ['Is InnooRyze a Zoho partner?', 'Yes. InnooRyze is a Zoho partner and works with businesses on Zoho CRM, marketing, implementation and ongoing support.', ['/contact?interest=MarTech%20Consulting%20%26%20Enablement', 'Talk to us about Zoho']],
  ['Has InnooRyze connected a client website to Zoho?', 'Yes. For Qualtura, InnooRyze designed and built a responsive website and connected its enquiry journey to Zoho, so enquiries arrive where the team already works.', ['/work/qualtura', 'Read the Qualtura case study']],
  ['Do we need Zoho Campaigns or Zoho Marketing Automation?', 'Zoho Campaigns is built for creating and sending email campaigns. Zoho Marketing Automation covers more, including website tracking, landing pages and customer journeys. If email is all you need today, start there and add the rest when a real journey calls for it.'],
  ['Can you improve a Zoho CRM we already use?', 'Yes. We begin with what people skip, repeat or keep in a spreadsheet. That usually shows which fields, rules and connections to fix first, before anything new is added.', ['/website-to-crm-check', 'Check your enquiry path']]
 ],
 '/platforms/adobe': [
  ['Which Adobe products does InnooRyze work with?', 'Adobe Experience Manager for content, Adobe Campaign and Adobe Marketo Engage for marketing automation, Adobe Experience Platform for customer data, and Adobe Analytics for measurement.', ['/platforms', 'See all platforms']],
  ['Where should an Adobe project start?', 'Start with one customer journey and the people who create, approve and publish it. That shows which Adobe products matter for the first release and which can wait.'],
  ['Do we need every Adobe product to see a result?', 'No. A well-scoped first release on the products you already use is easier to test, adopt and improve than a full suite introduced at once.']
 ],
 '/platforms/braze': [
  ['What is Braze used for?', 'Braze is a customer engagement platform. Teams use it to send messages across channels such as email, push and in-app, based on what customers do and what they have agreed to receive.'],
  ['What data does a Braze journey need?', 'It needs the event that starts it, the attributes that personalise it, a consent status and a clear reason to stop. Check those four before writing the messages.'],
  ['Should we begin with many campaigns or one journey?', 'Begin with one lifecycle moment that matters, such as a first purchase or a lapsed customer. Prove the data, timing and message there, then extend the pattern.', ['/growth-systems/martech-consulting-enablement', 'How we approach MarTech']]
 ],
 '/platforms/segment': [
  ['What does Segment do?', 'Segment collects customer events from websites, apps and other sources, and sends them to the analytics, marketing and data tools you choose. It works as a customer data platform when those events are joined into profiles.'],
  ['What is a tracking plan?', 'A tracking plan is the agreed list of events and attributes you collect, with a name, a definition and an owner for each. It stops two teams from recording the same action in different ways.'],
  ['How do we know our Segment data can be trusted?', 'Follow one real action from the website to the final tool. Check the name, the time, the customer it is attached to and the consent status at every step.', ['/growth-systems/data-intelligence-activation', 'Data Intelligence & Activation']]
 ],
 '/website-to-crm-check': [
  ['Why do website leads not show up in the CRM?', 'Common causes are a rejected or renamed field, an expired connection, a required value the form never asks for, an attachment that is too large and a duplicate rule that merges a new request into an old record. The website can still say thank you in every case.'],
  ['How do I compare form submissions with CRM leads?', 'Give every submission a reference and take one full day. List the references saved by the website, then find each one in the CRM. The missing references tell you more than the totals do.', ['/ideas-hub/website-to-crm-lead-capture', 'Follow a worked example']],
  ['Are my answers saved or sent to InnooRyze?', 'No. The check runs in your browser. Nothing you select is stored or sent. You can copy your open items and share them yourself.']
 ]
};
