// Published 2026-09-12. Strengthened for search and answer-engine clarity; URL, title, image and alt unchanged.
// Scope: the strategic case and decisions. Approval levels, handoff design and oversight measurement belong to
// a separate, unreleased story; do not duplicate those mechanics here.
export default {
 slug: 'why-ai-needs-human-centered-strategy',
 status: 'published',
 title: 'Why AI needs human-centered strategy.',
 seoTitle: 'Why AI Strategy Needs Human Context and Control',
 metaDescription: 'Why AI strategy still needs human context, judgment and control: defining the work, knowledge, action boundaries, risk and evaluation before choosing tools.',
 category: 'AI & Agents',
 type: 'Perspective',
 summary: 'A human-centered AI strategy starts from the work people do and the outcomes they own, then decides what AI may understand, prepare and act on, and where human judgment must stay in control.',
 published: '2026-09-12',
 updated: '2026-10-12',
 searchIntent: 'Informational / strategic: leaders asking why AI adoption needs human context, judgment and control, and what to decide before choosing AI tools.',
 plan: {
  topic: 'human-centered AI strategy',
  questions: ['Why does AI strategy need human judgment?', 'What should we decide before choosing AI tools?', 'Where should people stay in control of AI?', 'How do we evaluate whether AI is useful?'],
  entity: 'human-centered AI strategy',
  entities: ['AI agent', 'human judgment', 'NIST AI Risk Management Framework', 'business knowledge', 'action boundaries', 'evaluation'],
  role: 'hub',
  overlap: 'Group B. Owns the strategic case and the decisions leaders make before choosing AI. Points to the human-in-the-loop guide for approval and handoff mechanics.'
 },
 primaryCapability: 'ai-agents',
 tags: ['ai-agents', 'human-oversight', 'ai-evaluation'],
 image: '/assets/images/ideas-hub/articles/human-centered-ai/article-hero.webp',
 imageSize: [1600, 2400],
 imageAlt: 'A person concentrating on a screen through glass with warm and cyan reflections',
 imageBrief: 'Existing approved photograph (human-screen-portrait): a person concentrating on a screen, seen through glass with warm and cyan reflections. No replacement planned.',
 sections: [
  {heading: 'Why does AI strategy need a human-centered approach?', body: [
   'AI strategy needs a human-centered approach because AI can interpret requests, find information and prepare or take actions, but it does not own outcomes. People decide what a good result looks like, which decisions carry risk, when an action needs approval and who is accountable when something goes wrong. A human-centered AI strategy starts from the work people do and the customers they serve, and designs AI around that work rather than around the technology.',
   'This is consistent with the <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer">NIST AI Risk Management Framework</a>, a voluntary framework for incorporating trustworthiness into the design, development, use and evaluation of AI systems, which treats understanding the context of use as a starting point for managing AI risk.'
  ]},
  {heading: 'Define the work before choosing the AI', body: [
   'Begin with a customer need or a business process, not a model or a product. Describe who does the work today, what a good outcome looks like, what information is needed, where delays and errors occur and which decisions must remain with a person. That description gives the technology a useful purpose and a way to judge success.',
   'Starting from the work also clarifies what kind of AI fits. Some needs are met by a good answer, some by helping a skilled person work faster and some by an agent that carries out steps. The [[ai-agents-vs-chatbots-vs-copilots|differences between agents, chatbots and copilots]] follow directly from that description.'
  ]},
  {heading: 'Context decides whether an answer is useful', body: [
   'An answer is only helpful when it fits the situation: the customer, the product, the process and the policy that applies. Product knowledge, customer preferences and process rules should shape how an AI system responds. When information is missing or uncertain, the right behavior is a clear question or a handoff to a person, not a confident guess.'
  ]},
  {heading: 'Knowledge is a strategic asset, not a technical detail', body: [
   'AI systems that answer and act depend on the business knowledge they are given. If product information, policies and process documentation are outdated, scattered or contradictory, the AI will reflect that. A human-centered strategy treats knowledge as something owned: there are clear sources of truth, named owners and a routine for keeping them current.'
  ]},
  {heading: 'Decide where human judgment belongs', body: [
   'Not every decision needs a person, and not every decision should be automated. At a strategic level, three questions help:',
   {ul: [
    '<strong>Which outcomes carry real consequences</strong> for customers, money, reputation or compliance?',
    '<strong>Which decisions depend on judgment or relationships</strong> that information alone cannot capture?',
    '<strong>Which tasks are repetitive and rule-based</strong> enough for AI to prepare or complete?'
   ]},
   'The answers set the boundaries for any AI system the business builds.'
  ]},
  {heading: 'Set action boundaries before you build', body: [
   'Decide early which actions AI may prepare, which it may complete on its own and which always require a person. Make those boundaries understandable to the people who use and operate the system, and to customers where relevant. Approval points and handoffs are part of the design from the start, not controls added after launch.',
   'Translating those boundaries into autonomy levels, approval steps and handoff content is covered in designing human-in-the-loop AI agents.'
  ]},
  {heading: 'Treat risk as a design input', body: [
   'AI risk is not only a security or compliance review at the end. Inaccurate answers, inappropriate actions, exposure of personal data and over-reliance by users are all shaped by early design choices: what data the system can see, what it can do and how its output is checked. Considering these risks while defining the work produces safer systems and fewer surprises.'
  ]},
  {heading: 'Evaluate usefulness, not only speed', body: [
   'Faster is not automatically better. Evaluate whether the AI understood the request, used the right context, took or proposed an appropriate action and handed over when it should. Use real examples from the business, and include the people affected in judging quality.'
  ]},
  {heading: 'Learn from real use', body: [
   'Start with a bounded workflow and observe where customers and teams need help. Improve the knowledge, refine boundaries and handoffs, and expand only when evidence shows the system is reliable. Human understanding remains an ongoing part of the system, not a phase that ends at launch.'
  ]},
  {heading: 'Questions for leaders before approving an AI initiative', body: [
   {ol: [
    'Which work, customer need or process is this for, and what outcome will improve?',
    'Who owns that outcome today, and will they own it with AI in place?',
    'What knowledge does the system depend on, and who keeps it current?',
    'What may the system do on its own, and what always needs a person?',
    'How will we judge quality before launch and after it?',
    'How will customers and colleagues know when they are dealing with AI, and how do they reach a person?'
   ]},
   'If an initiative cannot answer these questions yet, the next step is to define the work, not to choose a tool. To test a specific workflow, use the AI agent readiness checklist. Our <a href="/ai-agents">AI agent design and build work</a> starts from the same questions.'
  ]}
 ]
};
