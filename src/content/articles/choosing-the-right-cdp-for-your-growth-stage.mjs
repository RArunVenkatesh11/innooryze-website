// Published 2026-09-12. Strengthened for search and answer-engine clarity; URL, title, image and alt unchanged.
// Scope: choosing a CDP by need and maturity. Architecture belongs to composable-cdp-vs-traditional-cdp;
// post-selection delivery belongs to a separate, unreleased story. Do not duplicate either here.
export default {
 slug: 'choosing-the-right-cdp-for-your-growth-stage',
 status: 'published',
 title: 'Choosing the right CDP for your growth stage.',
 seoTitle: 'How to Choose the Right CDP for Your Growth Stage',
 metaDescription: 'How to choose a customer data platform: start from use cases, check data and identity readiness, team capability and maturity, then evaluate vendors.',
 category: 'Data & Intelligence',
 type: 'Guide',
 summary: 'Choose a customer data platform (CDP) by starting from the customer decisions you need to improve, then matching the platform to your data, identity, activation needs and team capability.',
 published: '2026-09-12',
 updated: '2026-10-12',
 searchIntent: 'Commercial investigation: how to choose the right CDP for a business based on its use cases, data readiness and maturity.',
 plan: {
  topic: 'how to choose a CDP',
  questions: ['What is a customer data platform?', 'Do we need a CDP yet?', 'How do we evaluate CDP vendors?', 'Which CDP fits our growth stage?', 'What happens after we choose a CDP?'],
  entity: 'customer data platform (CDP)',
  entities: ['CDP Institute', 'first-party data', 'identity resolution', 'audience activation', 'CRM', 'marketing automation', 'data warehouse'],
  role: 'hub',
  overlap: 'Group A. Owns the selection decision (commercial investigation: which CDP, if any, fits our needs and maturity). Does not cover packaged vs composable architecture or post-selection delivery.'
 },
 primaryCapability: 'data-intelligence-activation',
 tags: ['cdp', 'customer-data-strategy', 'identity-resolution'],
 image: '/assets/images/ideas-hub/articles/choosing-a-cdp/article-hero.webp',
 imageSize: [1600, 758],
 imageAlt: 'Colourful optical patterns across a transparent measuring instrument against black',
 imageBrief: 'Existing approved photograph (optical-patterns): colourful optical patterns refracted through a transparent measuring instrument against a black background. No replacement planned.',
 sections: [
  {heading: 'How do you choose the right CDP?', body: [
   'Choose a customer data platform (CDP) by starting with the customer decisions and experiences you need to improve, not with a feature list. Define two or three first use cases, check whether your data and customer identifiers can support them, decide where audiences must be activated and confirm who will operate the platform. Then choose the least complex option that meets those needs and leaves room to grow.',
   'The right CDP for a business with one website and a customer relationship management (CRM) system is rarely the right CDP for a business with many brands, channels and data sources. Growth stage, data maturity and team capacity matter as much as platform capability.'
  ]},
  {heading: 'What is a customer data platform (CDP)?', body: [
   'A customer data platform collects customer data from many sources, unifies it into persistent customer profiles and makes those profiles available to other systems. The <a href="https://www.cdpinstitute.org/what-is-a-cdp/" target="_blank" rel="noopener noreferrer">CDP Institute</a> describes a CDP as packaged software that creates a persistent, unified customer database that is accessible to other systems.',
   'A CDP is different from a CRM, which manages relationships and sales or service processes, and from marketing automation, which runs engagement such as email journeys. The differences between CRM, marketing automation and a CDP are worth settling before any selection starts, because many first use cases can be met without a CDP.'
  ]},
  {heading: 'Start with use cases, not features', body: [
   'A CDP should solve specific problems. Write the first use cases in plain language, with the outcome each should change:',
   {ul: [
    'Stop sending acquisition offers to existing customers.',
    'Recognize returning customers on the website and show relevant content.',
    'Build audiences from website, app and purchase behavior for paid media.',
    'Give sales or service teams a fuller view of customer activity.'
   ]},
   'Each use case defines the data a CDP needs, the identity it depends on and the system that must act on the result. That is the brief your selection should answer.'
  ]},
  {heading: 'Check your data readiness', body: [
   'A CDP can only unify the data you can supply. For each use case, list the sources, the events and attributes required, who owns them and whether the data is accurate and current. Confirm the consent and lawful basis for using it for that purpose.',
   'If key data is missing, inconsistent or unowned, address that first. A first-party data strategy helps decide what to collect and why.'
  ]},
  {heading: 'Check your identity readiness', body: [
   'Unified profiles depend on identifiers that link activity to the same person or account: email addresses, customer IDs, account IDs, phone numbers or device identifiers. Check which identifiers each source holds, how reliable they are and whether customers can be recognized across channels.',
   'Weak identity data is one of the most common reasons CDP value is slower than expected. How profiles are matched and merged is explained in customer identity resolution.'
  ]},
  {heading: 'Decide where activation must happen', body: [
   'Activation means sending audiences or attributes to the systems that use them: advertising platforms, email and marketing automation, the website, the CRM or analytics. For each use case, note the destination and how quickly data must arrive. Same-session website personalization needs very different capabilities from a weekly audience refresh for paid media.',
   'Activation requirements often narrow the shortlist faster than any other criterion.'
  ]},
  {heading: 'Confirm who will operate the CDP', body: [
   'Every CDP needs an operating model: owners for the tracking plan and data quality, people who build and maintain audiences, technical support for sources and integrations, and someone accountable for the business results. Some CDPs are designed for marketing teams to operate with limited technical help; others assume a capable data or engineering team.',
   'Choose a platform your team can realistically run. A capable platform that nobody operates well delivers less than a simpler one used every day.'
  ]},
  {heading: 'Match the CDP to your growth stage', body: [
   {table: {caption: 'Growth stage, signals and what usually fits', head: ['Stage', 'Typical signals', 'What usually fits'], rows: [
    ['Foundation', 'One or two main channels; data mostly in a CRM and analytics; small team', 'Improve CRM, analytics and integrations first; a CDP is often premature'],
    ['Scaling', 'Several channels and sources; inconsistent audiences; growing personalization needs', 'A focused CDP for a few priority use cases, operated by marketing with technical support'],
    ['Complex', 'Many brands, regions or products; large data volumes; a data warehouse team', 'A CDP architecture chosen alongside the data platform, with clear ownership between data and marketing teams']
   ]}},
   'At the complex end, architecture becomes a decision in its own right. The trade-offs between a packaged platform and a warehouse-based approach are covered in [[composable-cdp-vs-traditional-cdp|composable vs traditional CDP]].'
  ]},
  {heading: 'Questions to ask CDP vendors', body: [
   {ol: [
    'Which of our first use cases can you demonstrate with data like ours, not sample data?',
    'How are identities matched and merged, and how can we control and review the rules?',
    'Which of our activation destinations are supported, and how quickly does data arrive?',
    'Who on our team would operate the platform day to day, and what skills does that require?',
    'How are consent, data access and deletion requests handled across connected systems?',
    'What does a typical first implementation involve, and what do customers usually underestimate?',
    'How does pricing change as data volume, profiles or destinations grow?',
    'If we leave, how do we get our data and configurations out?'
   ]}
  ]},
  {heading: 'A simple decision framework', body: [
   {ul: [
    '<strong>No clear use case yet:</strong> do not buy a CDP. Define the use cases and fix data basics first.',
    '<strong>Use cases are met by the CRM or marketing automation:</strong> improve those systems and their integrations instead.',
    '<strong>Use cases need unified data across several sources and channels:</strong> shortlist CDPs against the use cases, identity, activation and operating criteria above.',
    '<strong>A trusted data warehouse and a capable data team already exist:</strong> include warehouse-based options in the shortlist and compare operating models.'
   ]}
  ]},
  {heading: 'What happens after you choose a CDP?', body: [
   'Selection is the start of the work. Implementation covers the tracking plan, source connections, identity rules, audiences, destinations, governance and value measurement, usually phased around the first use cases. The CDP implementation roadmap sets out those phases.',
   'Before signing, write a one-page brief for the first use case: audience, sources, identifiers, destination, owner and success measure. If a vendor cannot show how its platform delivers that brief, it is not yet the right choice. Our <a href="/growth-systems/data-intelligence-activation">customer data and activation work</a> helps teams build that brief and choose with confidence.'
  ]}
 ]
};
