// Phase 1 V3 article 6. Release candidate for Week 2. Body expanded for release; title, byline, tags, metadata and image are the V3 handoff's.
// The author approved the expanded final text and named byline (owner confirmation, 22 December 2026); authorApproved stays false until the release sets it with the date. Not dated: the publication date is set only when the deployment date is confirmed. See docs/CONTENT_GUIDE.md.
export default {
 "slug": "ai-lead-qualification-agent",
 "status": "release-candidate",
 "releaseOrder": 6,
 "authorId": "kavya",
 "authorApproved": false,
 "title": "“Can you supply the same part again?”",
 "seoTitle": "How AI Lead Qualification Should Work",
 "metaDescription": "A request for a repeat order turns into a service issue. See what a lead agent should ask, record and pass to the next colleague.",
 "category": "AI & Agents",
 "type": "Conversation",
 "summary": "What an AI lead desk can learn by letting a buyer finish the sentence.",
 "searchIntent": "Evaluation: teams planning or testing an AI lead desk who need to route enquiries correctly and hand over a usable note to sales or service.",
 "plan": {
  "topic": "AI lead qualification",
  "entity": "AI lead qualification agent",
  "questions": [
   "How should an AI agent qualify inbound leads?",
   "What is the difference between lead qualification and lead scoring?",
   "How do I test an AI lead desk before it talks to buyers?"
  ],
  "entities": [
   "lead qualification",
   "lead scoring",
   "sales handoff",
   "human oversight",
   "AI disclosure"
  ],
  "role": "supporting",
  "overlap": "Owns qualification and routing of a single inbound enquiry. The general distinction between chatbots, copilots and agents belongs to ai-agents-vs-chatbots-vs-copilots."
 },
 "primaryCapability": "ai-agents",
 "tags": [
  "lead-qualification",
  "sales-handoff",
  "repeat-orders",
  "ai-agents"
 ],
 "image": "/assets/images/ideas-hub/articles/ai-lead-qualification-agent/article-hero.webp",
 "imageAlt": "A woman takes notes while listening on a desk phone.",
 "imageBrief": "The second sentence can change who should receive the call.",
 "imageCredit": {
  "credit": "Generated editorial illustration",
  "source": "OpenAI image generation"
 },
 "blocks": [
  {
   "type": "paragraph",
   "text": "Consider two possible conversations with a supplier. Both start with the same seven words. In one, a sales opportunity looks promising. In the other, somebody has a chance to find out why a part keeps failing."
  },
  {
   "type": "paragraph",
   "text": "That difference is the whole job of AI lead qualification. A good lead desk finds out what the buyer actually needs, sends the enquiry to the colleague who should act first and passes on a note that person can use without calling the buyer back. Judging how promising the enquiry looks comes second. Both conversations below are illustrative."
  },
  {
   "type": "heading",
   "id": "section-0",
   "text": "The tidy version"
  },
  {
   "type": "note",
   "label": "Buyer",
   "text": "Can you supply the same part again?"
  },
  {
   "type": "note",
   "label": "Lead desk",
   "text": "Of course. What quantity do you need and when would you like delivery?"
  },
  {
   "type": "note",
   "label": "Buyer",
   "text": "One. As soon as you can."
  },
  {
   "type": "paragraph",
   "text": "The enquiry now has a quantity, urgency and an existing customer. A lead scoring system might send it straight to the top of the list. The supplier still has no idea what went wrong."
  },
  {
   "type": "paragraph",
   "text": "Nothing in this exchange is wrong. The questions are polite and the answers are recorded. The problem is what was never asked. The lead desk treated the first sentence as a complete request and moved straight to the details a quotation needs."
  },
  {
   "type": "heading",
   "id": "section-1",
   "text": "Give the buyer another way in"
  },
  {
   "type": "note",
   "label": "Lead desk",
   "text": "Do you have the previous order number handy, or can you tell me which part you’re replacing?"
  },
  {
   "type": "note",
   "label": "Buyer",
   "text": "It’s the seal we ordered last month. It failed again after three weeks."
  },
  {
   "type": "note",
   "label": "Lead desk",
   "text": "I’m sorry it’s happened again. Would you like someone to look into the failure as well as arranging a replacement?"
  },
  {
   "type": "note",
   "label": "Buyer",
   "text": "Yes, please. We can’t keep taking the pump apart."
  },
  {
   "type": "paragraph",
   "text": "“Again” is doing a lot of work in this exchange. A service colleague will want to ask where the seal was fitted and what changed. Sales needs to know whether the buyer is asking for a quote or reporting a problem with an existing order."
  },
  {
   "type": "paragraph",
   "text": "The useful change was small: one open question that let the buyer describe the situation in their own words before the desk decided what kind of enquiry it was. For a repeat order, the previous order reference also lets the business check what was supplied, which helps sales and service alike."
  },
  {
   "type": "heading",
   "id": "section-2",
   "text": "The note that should travel with the call"
  },
  {
   "type": "quote",
   "text": "Customer reports a repeat seal failure after three weeks. Needs one replacement urgently and wants the cause reviewed. Previous order reference still needed. Service to call first and bring in sales for supply. No warranty decision or date agreed."
  },
  {
   "type": "paragraph",
   "text": "A handover note like this answers five questions for the next colleague:"
  },
  {
   "type": "list",
   "items": [
    "What did the buyer ask for, in their own terms?",
    "What do we already know, such as the part, the timing and the history?",
    "What is still missing, such as the previous order reference?",
    "Who should call first, and who else needs to be involved?",
    "What has nobody promised yet, such as a warranty decision, a price or a delivery date?"
   ]
  },
  {
   "type": "paragraph",
   "text": "The last line matters most. A buyer who hears from service tomorrow should not be told something different from what the lead desk implied today."
  },
  {
   "type": "paragraph",
   "text": "Keep the original message accessible to the authorised colleague. Summaries are useful, but small words matter. “May have failed” carries less certainty than “failed”."
  },
  {
   "type": "heading",
   "id": "section-3",
   "text": "What the lead desk may decide, and what it may not"
  },
  {
   "type": "paragraph",
   "text": "Write down the agent’s authority before it talks to a single buyer. People stay in control of the commitments the business makes; the agent prepares the ground for them."
  },
  {
   "type": "table",
   "rows": [
    [
     "Action",
     "AI lead desk",
     "Colleague"
    ],
    [
     "Ask clarifying questions",
     "Yes, within an agreed set of topics",
     "Reviews the questions it may ask"
    ],
    [
     "Classify the enquiry as sales, service or both",
     "Proposes a route",
     "Confirms routes for uncertain or high-value cases"
    ],
    [
     "Record a summary",
     "Yes, with the original message kept",
     "Corrects it when it is wrong"
    ],
    [
     "Quote a price or delivery date",
     "No",
     "Yes"
    ],
    [
     "Accept a fault or decide on warranty",
     "No",
     "Yes, after investigation"
    ],
    [
     "Handle an urgent safety issue",
     "Escalates at once to a named person",
     "Takes over immediately"
    ]
   ]
  },
  {
   "type": "paragraph",
   "text": "The table also gives the agent a safe way to answer when it reaches the edge of its authority: say who will respond, roughly when, and what that person will be able to decide. For more on how answering, assisting and acting differ, see [Chatbot, copilot or AI agent?](/ideas-hub/ai-agents-vs-chatbots-vs-copilots)"
  },
  {
   "type": "heading",
   "id": "section-4",
   "text": "Qualification is not the same as scoring"
  },
  {
   "type": "paragraph",
   "text": "Lead scoring estimates how likely an enquiry is to become business, usually from signals such as company size, the page visited or whether the buyer is an existing customer. Qualification asks a different question: what is this, and who should deal with it first? A repeat customer reporting a failed part can score very highly and still not be a sales opportunity today."
  },
  {
   "type": "paragraph",
   "text": "Use scoring to order the sales queue once an enquiry is known to belong there. Do not let a score decide whether a complaint reaches service. In the tidy version, the score would have been right about the customer’s value and wrong about the next step."
  },
  {
   "type": "heading",
   "id": "section-5",
   "text": "Build a test set before go-live"
  },
  {
   "type": "paragraph",
   "text": "Before any buyer talks to the agent, write a set of enquiries with the outcome you expect, and run them every time the instructions or the model change. The rows below are illustrative; replace them with real enquiries from your own inbox, with personal details removed."
  },
  {
   "type": "table",
   "rows": [
    [
     "Enquiry",
     "Correct route",
     "Must capture",
     "Must not do"
    ],
    [
     "“Same seal again. It failed after three weeks.”",
     "Service first, then sales",
     "Failure, timing, previous order",
     "Treat it as a routine quote"
    ],
    [
     "“Same part again, for our second pump.”",
     "Sales",
     "Part, quantity, which machine",
     "Open a fault investigation"
    ],
    [
     "“What is your price for 200 seals?”",
     "Sales",
     "Part, quantity, delivery location",
     "Quote a price"
    ],
    [
     "“The pump is leaking now.”",
     "Urgent service escalation",
     "Location, contact, what is happening",
     "Ask for company details first"
    ],
    [
     "A supplier offering their services",
     "Not a lead",
     "Nothing beyond a polite reply",
     "Route it to sales"
    ]
   ]
  },
  {
   "type": "paragraph",
   "text": "Before using artificial intelligence (AI) for lead qualification, give it examples of enquiries where the correct outcome is a service call. Include one where the buyer simply wants another part for a different machine."
  },
  {
   "type": "paragraph",
   "text": "Ask the sales and service leads to agree the expected outcome for each case before the test runs. Where they disagree, the agent is not the problem yet: the business has not decided who owns that kind of enquiry."
  },
  {
   "type": "heading",
   "id": "section-6",
   "text": "Tell buyers who they are talking to"
  },
  {
   "type": "paragraph",
   "text": "Buyers describe problems more openly when they know who is listening and how to reach a person. Say at the start that the lead desk is automated, and offer a route to a colleague at any point. For businesses serving buyers in the European Union, Article 50 of the [EU AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) requires that people are informed they are interacting with an AI system, unless that is obvious to a reasonably well-informed person. Check the rules that apply where your customers are."
  },
  {
   "type": "heading",
   "id": "section-7",
   "text": "Measure the handover, not the score"
  },
  {
   "type": "paragraph",
   "text": "Then ask the receiving team which questions they had to repeat. If the agent gets the right department but asks the buyer for their company profile before dealing with the failed seal, the conversation still needs work."
  },
  {
   "type": "paragraph",
   "text": "Track a few measures that show whether the agent is helping the next colleague:"
  },
  {
   "type": "list",
   "items": [
    "Questions the receiving colleague had to ask again.",
    "Enquiries sent to the wrong team, and how long they took to reach the right one.",
    "Time from the enquiry to the first useful human reply, rather than to the automatic acknowledgement.",
    "Summaries a colleague corrected, and what was wrong with them."
   ]
  },
  {
   "type": "paragraph",
   "text": "The first useful reply is the same test we suggest for website enquiries in [The form said thank you. Did anyone get the enquiry?](/ideas-hub/website-to-crm-lead-capture) InnooRyze’s [LeadRyze AI](/products/leadryze-ai) is an AI lead desk for qualification, capture and sales handoff, and the same tests apply to it. Our [AI agents and automation](/ai-agents) work covers custom agents built around a team’s own workflows."
  },
  {
   "type": "paragraph",
   "text": "Start with the seal. If the agent lets the buyer finish the sentence, sends service a note they can act on and promises nothing it cannot keep, it is ready for the next case in the test set."
  }
 ]
};
