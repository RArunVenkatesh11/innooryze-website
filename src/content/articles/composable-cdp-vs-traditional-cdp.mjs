// Phase 1 V3 article 1 of 3. Text, byline, tags and image are the V3 handoff's, copied verbatim.
// Published 21 December 2026, the deployment date, after Suganth approved the final text and named byline
// (owner confirmation, 21 December 2026). See docs/CONTENT_GUIDE.md.
export default {
 "slug": "composable-cdp-vs-traditional-cdp",
 "status": "published",
 "releaseOrder": 1,
 "authorId": "suganth",
 "authorApproved": true,
 "published": "2026-12-21",
 "updated": "2026-12-21",
 "title": "Can your CDP stop an email that’s already queued?",
 "seoTitle": "Composable CDP vs Traditional CDP",
 "metaDescription": "Follow a service complaint through two customer data platforms to see who can stop a badly timed email and what each approach costs.",
 "category": "Data & Intelligence",
 "type": "Buying guide",
 "summary": "A one-hour test for anyone choosing between a composable and a traditional customer data platform.",
 "searchIntent": "Commercial investigation: data and marketing leaders comparing a composable (warehouse-based) CDP with a traditional, integrated CDP before a vendor trial.",
 "plan": {
  "topic": "composable CDP vs traditional CDP",
  "entity": "customer data platform (CDP)",
  "questions": [
   "What is the difference between a composable CDP and a traditional CDP?",
   "How do I test whether a CDP can suppress a promotional email after a service complaint?",
   "When is a CDP not needed yet?"
  ],
  "entities": [
   "composable CDP",
   "integrated CDP",
   "data warehouse",
   "audience activation",
   "campaign suppression"
  ],
  "role": "supporting",
  "overlap": "Owns the architecture and operating-model trial. Platform choice by growth stage belongs to choosing-the-right-cdp-for-your-growth-stage."
 },
 "primaryCapability": "data-intelligence-activation",
 "tags": [
  "cdp",
  "audience-activation",
  "campaign-suppression",
  "customer-data-strategy"
 ],
 "image": "/assets/images/ideas-hub/articles/composable-cdp-vs-traditional-cdp/article-hero.webp",
 "imageAlt": "Overlapping blades of a camera aperture reflect teal and amber.",
 "imageBrief": "Individual parts create a single opening.",
 "imageCredit": {
  "credit": "Generated editorial illustration",
  "source": "OpenAI image generation"
 },
 "blocks": [
  {
   "type": "paragraph",
   "text": "At 9.00 a buyer raises a complaint about a shipment that never arrived. At 10.00 the same buyer is due to get an email asking if they would like to order again."
  },
  {
   "type": "paragraph",
   "text": "Give both vendors a test account and those two times. Ask them to stop the email. Then ask the person who would be on duty tomorrow to do it again without help."
  },
  {
   "type": "paragraph",
   "text": "That second run is where the differences between customer data platforms (CDPs) get interesting."
  },
  {
   "type": "heading",
   "id": "section-0",
   "text": "Two ways to carry the news"
  },
  {
   "type": "paragraph",
   "text": "In a warehouse, your team might already maintain a table with one row per customer account. The row shows which sites belong to the account, which purchases are complete and which service cases remain open. With a composable approach, your data team could add a rule to that table and connect the result to the email platform."
  },
  {
   "type": "paragraph",
   "text": "In an integrated approach, the service system might send a case update directly to the CDP. The platform associates it with a profile and removes that profile from a promotional audience. Someone still has to agree which account the case belongs to and what removal means for a message already waiting to go out."
  },
  {
   "type": "paragraph",
   "text": "[Hightouch describes a warehouse approach](https://hightouch.com/blog/composable-cdp). [Adobe explains how it assembles a customer profile](https://experienceleague.adobe.com/en/docs/experience-platform/profile/home). These are two useful examples. Individual products can combine elements of both."
  },
  {
   "type": "table",
   "rows": [
    [
     "Decision",
     "Composable approach",
     "Integrated approach"
    ],
    [
     "Where do we correct a bad match?",
     "Often in a shared customer model",
     "Often in the platform’s profile rules"
    ],
    [
     "Who can change an audience?",
     "Marketing can use the fields the data team exposes",
     "Marketing can use the fields available in the platform"
    ],
    [
     "What might delay a change?",
     "A source update, model refresh or outbound sync",
     "Data arrival, profile processing or audience delivery"
    ],
    [
     "What should we cost?",
     "Warehouse use, connectors and ongoing engineering",
     "Platform use, implementation, connections and support"
    ]
   ]
  },
  {
   "type": "heading",
   "id": "section-1",
   "text": "A branch the demonstration usually misses"
  },
  {
   "type": "paragraph",
   "text": "Imagine a distributor with one billing account and two factories. Only the first factory has an open complaint. A buyer places orders for both. Should the business pause promotions to the buyer, everyone at the first factory or the entire account?"
  },
  {
   "type": "paragraph",
   "text": "Each answer requires a different relationship in the data. A contact record alone cannot tell you which policy the business intended. Draw the buyer, sites and account on paper. Ask service and marketing to circle everyone who should be excluded. Resolve any disagreement before choosing where to store the rule."
  },
  {
   "type": "paragraph",
   "text": "For this trial, say the complaint should pause messages about the first factory only. Leave a second email queued for the unaffected factory. If the demonstration stops both messages, it has failed half the test."
  },
  {
   "type": "heading",
   "id": "section-2",
   "text": "Work backwards from 10.00"
  },
  {
   "type": "paragraph",
   "text": "Find out when the email platform last checks the audience. Suppose the address list was copied across at 8.30. By 9.03 the warehouse knows about the complaint. At 9.05 the audience is correct. Unless the sender checks again or accepts a cancellation, the 10.00 email still goes out."
  },
  {
   "type": "quote",
   "text": "The number worth writing down is the last minute at which somebody can still stop the send."
  },
  {
   "type": "paragraph",
   "text": "Record the arrival time at each system. Ask who gets a warning when an update is late. Then close the complaint, leave a separate opt-out in place and check that the promotional email stays suppressed."
  },
  {
   "type": "heading",
   "id": "section-3",
   "text": "Who takes the call tomorrow?"
  },
  {
   "type": "paragraph",
   "text": "A composable approach is worth testing first when teams already trust the same account model, someone maintains it and several channels need the same decision. A change to the complaint rule can then benefit email, the sales desk and the account portal together."
  },
  {
   "type": "paragraph",
   "text": "Check the support arrangement. If the table is usually refreshed overnight, a marketing colleague expecting a change within minutes will be disappointed. Price the work to achieve the required timing. Include the person who investigates a missed update on a Friday evening."
  },
  {
   "type": "paragraph",
   "text": "An integrated platform deserves an early trial when a small team needs a supported set of collection, profile and audience tools, especially if its existing data sits in disconnected reports. Ask which jobs the vendor takes on after setup, which require a partner and who can change a rule during a campaign."
  },
  {
   "type": "paragraph",
   "text": "There is also a cheaper possibility. If this is the only decision you need to make and your email system can already check the service flag reliably, use that path first. The strongest case for a CDP usually emerges when the same customer decision has to survive several handovers."
  },
  {
   "type": "paragraph",
   "text": "The deciding question for the buying team is quite ordinary. When the customer calls at 9.55, who can tell them what will happen at 10.00?"
  }
 ]
};
