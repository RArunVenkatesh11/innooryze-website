// Phase 1 V3 article 2 of 3. Text, byline, tags and image are the V3 handoff's, copied verbatim.
// Published 21 December 2026, the deployment date, after Kavya R approved the final text and named byline
// (owner confirmation, 21 December 2026). See docs/CONTENT_GUIDE.md.
export default {
 "slug": "website-to-crm-lead-capture",
 "status": "published",
 "releaseOrder": 2,
 "authorId": "kavya",
 "authorApproved": true,
 "published": "2026-12-21",
 "updated": "2026-12-21",
 "title": "The form said thank you. Did anyone get the enquiry?",
 "seoTitle": "Website to CRM Lead Capture",
 "metaDescription": "Trace an enquiry from a website receipt to a salesperson’s first useful reply. Separate missing records from unassigned and overdue requests.",
 "category": "MarTech",
 "type": "Investigation",
 "summary": "In this worked example, the website received 40 requests. Only 29 buyers got a useful reply. Where did the other eleven go?",
 "searchIntent": "Problem solving: marketing and sales operations teams tracing website enquiries that never reach a useful CRM follow-up.",
 "plan": {
  "topic": "website to CRM lead capture",
  "entity": "customer relationship management (CRM) system",
  "questions": [
   "Why do website enquiries go missing before they reach sales?",
   "How do I reconcile website form submissions with CRM leads?",
   "How do I stop duplicate leads when a CRM connection retries?"
  ],
  "entities": [
   "lead capture",
   "lead assignment",
   "sales handoff",
   "enquiry reference",
   "duplicate prevention"
  ],
  "role": "supporting",
  "overlap": "Owns the enquiry handover from website receipt to first useful reply. Platform implementation sequencing belongs to MarTech implementation articles."
 },
 "primaryCapability": "martech-consulting-enablement",
 "tags": [
  "lead-capture",
  "crm",
  "sales-handoff"
 ],
 "image": "/assets/images/ideas-hub/articles/website-to-crm-lead-capture/article-hero.webp",
 "imageAlt": "An orange envelope slips between two pale stone slabs.",
 "imageBrief": "A lost enquiry made physical.",
 "imageCredit": {
  "credit": "Generated editorial illustration",
  "source": "OpenAI image generation"
 },
 "blocks": [
  {
   "type": "paragraph",
   "text": "A buyer enquires about a replacement part on Friday afternoon. On Tuesday they call. The person answering asks them to send the drawing again."
  },
  {
   "type": "paragraph",
   "text": "The website team can produce the receipt. The sales manager can produce a list of this week’s leads. Both are convinced the enquiry belongs to the other team."
  },
  {
   "type": "heading",
   "id": "section-0",
   "text": "Reconstruct one day"
  },
  {
   "type": "paragraph",
   "text": "Start with distinct requests, including those from people who already have a record in the customer relationship management (CRM) system. A returning buyer can ask for two entirely different things."
  },
  {
   "type": "note",
   "label": "40 received",
   "text": "The website saved 40 distinct requests and gave each one a reference."
  },
  {
   "type": "note",
   "label": "36 found",
   "text": "Four references never appeared in the CRM. Check delivery errors and rejected fields. Compare the missing four before blaming the connection. They might all contain an attachment."
  },
  {
   "type": "note",
   "label": "32 assigned",
   "text": "Another four made it into the CRM but have no owner. Look at the product and territory on those records. Find the person who receives a request that matches no rule."
  },
  {
   "type": "note",
   "label": "29 answered",
   "text": "Three more have a name against them but no useful reply. Check for leave, a handover or a customer who asked to be contacted later."
  },
  {
   "type": "paragraph",
   "text": "Eleven gaps. Three owners. An automatic receipt would have made the response report look perfect."
  },
  {
   "type": "heading",
   "id": "section-1",
   "text": "What the buyer can give you"
  },
  {
   "type": "paragraph",
   "text": "Show a reference number once the request is safely saved. Tell the buyer what happens next and provide a way to add information to that same request. A form that loses its attachment should say so while the buyer still has the file handy."
  },
  {
   "type": "paragraph",
   "text": "Pass the original product, page, requested quantity and message to sales where relevant. Preserve the buyer’s own wording. “Need a replacement before shutdown” says something a generic “spares” category loses."
  },
  {
   "type": "paragraph",
   "text": "The reference identifies this particular request. A contact ID identifies the person. Keeping both saves the supplier from overwriting an earlier enquiry every time the same purchasing officer sends a new drawing."
  },
  {
   "type": "heading",
   "id": "section-2",
   "text": "The duplicate nobody expects"
  },
  {
   "type": "paragraph",
   "text": "If the CRM is unavailable, retain the request securely for another attempt. Check the original reference before sending it again. A connection can fail just after the CRM saves the record. Retrying blindly could assign two people to call the same buyer."
  },
  {
   "type": "paragraph",
   "text": "An easy rehearsal is to save a request in a test CRM and deliberately withhold its confirmation from the website. Repeat the delivery. Check that one reference still leads to one active request, with the original submission time intact."
  },
  {
   "type": "heading",
   "id": "section-3",
   "text": "Listen to the first ten seconds"
  },
  {
   "type": "paragraph",
   "text": "Track time to the first useful human response separately from the automatic receipt. Then read the reply. Did it address the part, the drawing and the shutdown date? A quick request to repeat everything is still a failed handover."
  },
  {
   "type": "quote",
   "text": "“I’ve got your drawing in front of me. Can we talk about the shutdown date?”"
  },
  {
   "type": "paragraph",
   "text": "That sentence would have saved the buyer a second trip through the form. It also tells the sales manager more about the handover than a green tick beside “sent”."
  }
 ]
};
