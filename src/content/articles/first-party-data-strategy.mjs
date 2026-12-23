// Phase 1 V3 article 5. Release candidate for Week 2. Body expanded for release; title, byline, tags, metadata and image are the V3 handoff's.
// The author approved the expanded final text and named byline (owner confirmation, 22 December 2026); authorApproved stays false until the release sets it with the date. Not dated: the publication date is set only when the deployment date is confirmed. See docs/CONTENT_GUIDE.md.
export default {
 "slug": "first-party-data-strategy",
 "status": "release-candidate",
 "releaseOrder": 5,
 "authorId": "karpagavalli",
 "authorApproved": false,
 "title": "“Could you send the instructions in Tamil?”",
 "seoTitle": "A Practical First-Party Data Strategy",
 "metaDescription": "A request for a Tamil installation guide reveals which preferences are worth keeping, how to scope them and when to ask again.",
 "category": "Data & Intelligence",
 "type": "Perspective",
 "summary": "A first-party data decision hiding in an ordinary service request.",
 "searchIntent": "Strategy and governance: teams deciding which customer details to keep, where they belong and when to confirm them, without collecting data they cannot maintain.",
 "plan": {
  "topic": "first-party data strategy",
  "entity": "first-party data",
  "questions": [
   "What is a practical first-party data strategy?",
   "When should a customer preference become a stored field?",
   "When should a business ask a customer to confirm a stored preference again?"
  ],
  "entities": [
   "customer preferences",
   "data minimisation",
   "preference scope",
   "data retention",
   "customer data platform"
  ],
  "role": "supporting",
  "overlap": "Owns the decision to keep, scope and reconfirm a customer detail. Choosing a customer data platform belongs to the CDP articles."
 },
 "primaryCapability": "data-intelligence-activation",
 "tags": [
  "first-party-data",
  "customer-preferences",
  "personalisation"
 ],
 "image": "/assets/images/ideas-hub/articles/first-party-data-strategy/article-hero.webp",
 "imageAlt": "A droplet falls from a leaf towards concentric ripples.",
 "imageBrief": "A single first-hand detail can change later interactions.",
 "imageCredit": {
  "credit": "Generated editorial illustration",
  "source": "OpenAI image generation"
 },
 "blocks": [
  {
   "type": "paragraph",
   "text": "The guide exists. It takes a colleague a minute to find the Tamil copy and send it. Three months later the same customer asks again."
  },
  {
   "type": "paragraph",
   "text": "It is tempting to fix this by adding “Preferred language” to the customer record. Before changing the database, read the original message once more."
  },
  {
   "type": "quote",
   "text": "“Could you send the instructions in Tamil? The installer is coming this afternoon.”"
  },
  {
   "type": "paragraph",
   "text": "Who is the Tamil reader?"
  },
  {
   "type": "paragraph",
   "text": "The short answer is that a practical first-party data strategy is made of small decisions like this one. Keep a detail only when you know whom it describes, what it will be used for, who may change it and when it should be checked again. Plenty of requests deserve a good reply and no new field at all."
  },
  {
   "type": "heading",
   "id": "section-0",
   "text": "Three reasonable replies"
  },
  {
   "type": "note",
   "label": "If this is a one-off",
   "text": "“Here’s the Tamil edition for your installer. The diagrams are on page four.”"
  },
  {
   "type": "note",
   "label": "If another installation is due",
   "text": "“Would you like us to include the Tamil edition with the guides for this site next time?”"
  },
  {
   "type": "note",
   "label": "If the customer is changing their own preference",
   "text": "“You can choose the language for installation guides in your account. You can also change it back there.”"
  },
  {
   "type": "paragraph",
   "text": "The first reply requires no new customer preference. The second belongs to a site. The third may belong to a person. A single field on the company account cannot express all three."
  },
  {
   "type": "paragraph",
   "text": "Each reply is correct in its own situation. The mistake is choosing the third, the most permanent one, because it is the easiest to build. A colleague who sends the right guide this afternoon has solved the customer’s problem. A field that applies one person’s request to an entire company creates a new one."
  },
  {
   "type": "heading",
   "id": "section-1",
   "text": "What the business has actually learned"
  },
  {
   "type": "paragraph",
   "text": "First-party data is information a business collects through its own interactions with customers. A practical strategy sets out why a detail is needed, where it belongs, how it may be used and when it should change or disappear."
  },
  {
   "type": "paragraph",
   "text": "That definition separates it from data bought or borrowed from elsewhere, but it does not make every detail worth keeping. The useful question is narrower: what did this customer tell us, and about what? Here the customer told the business that an installer at one location reads Tamil and needs the guide today. It did not learn the language of the buyer, the company or every future document."
  },
  {
   "type": "paragraph",
   "text": "Record the scope of the answer. The language for installation guides may belong to a person, a site or an order. Your billing team has no reason to change the language of invoices because someone requested a manual."
  },
  {
   "type": "paragraph",
   "text": "For the site request, record what was asked, the site it applies to and who can update it. Let the person arranging the next installation see that choice. Service staff should be able to explain it without guessing which colleague spoke to the customer last year."
  },
  {
   "type": "heading",
   "id": "section-2",
   "text": "Decide where the answer belongs"
  },
  {
   "type": "paragraph",
   "text": "Most preference mistakes are scope mistakes. Before choosing a field, decide which record the answer describes. The table below uses the installation guide as an illustrative example."
  },
  {
   "type": "table",
   "rows": [
    [
     "Scope",
     "Example",
     "Who can change it",
     "Where staff should see it"
    ],
    [
     "This order",
     "Send the Tamil guide with today’s delivery",
     "The colleague handling the order",
     "On the order or service request"
    ],
    [
     "A site",
     "Installers at this plant read Tamil",
     "The site contact, or staff on their instruction",
     "When planning work for that site"
    ],
    [
     "A person",
     "This customer prefers Tamil for guides they receive",
     "The person, ideally through their account",
     "Whenever a guide is sent to them"
    ],
    [
     "The account",
     "Contracts and invoices are issued in English",
     "Whoever manages the commercial agreement",
     "In billing and contract records only"
    ]
   ]
  },
  {
   "type": "paragraph",
   "text": "Notice that the same word, Tamil, appears in three rows with three different meanings. Keeping them apart is what lets billing carry on in English while the installers get the guide they can use."
  },
  {
   "type": "heading",
   "id": "section-3",
   "text": "Four questions before adding a field"
  },
  {
   "type": "paragraph",
   "text": "A new field is a promise to keep the information accurate for as long as you hold it. Ask four questions before making that promise:"
  },
  {
   "type": "list",
   "items": [
    "Will someone use it again in a process you can name, such as preparing the next installation pack?",
    "Whom or what does it describe: an order, a site, a person or the account?",
    "Who can see it, who can correct it, and how does a customer ask for a change?",
    "What happens when it is wrong or out of date, and when will somebody check it?"
   ]
  },
  {
   "type": "paragraph",
   "text": "If the first answer is no, the reply alone is enough. If you cannot answer the last question, the field will quietly go stale. Data protection rules point the same way. The European Commission’s summary of the GDPR describes personal data as [adequate, relevant and limited to what is necessary for the purpose](https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/principles-gdpr_en), stored for no longer than needed. Laws differ by country, including India’s Digital Personal Data Protection Act, 2023, so confirm the rules that apply to your customers."
  },
  {
   "type": "paragraph",
   "text": "Keep service preferences separate from permission for promotional contact. Agree the purpose, access and retention of the fields with the person responsible for privacy in your business. Give staff a way to correct information a customer disputes."
  },
  {
   "type": "heading",
   "id": "section-4",
   "text": "When to ask again"
  },
  {
   "type": "paragraph",
   "text": "A stored preference is an assumption about the future. Ask again when the facts behind it may have changed, rather than on a fixed schedule:"
  },
  {
   "type": "list",
   "items": [
    "A new site, a new installer team or a different contact is involved.",
    "An order goes to a location the preference was not recorded for.",
    "A long gap has passed since the preference was last used.",
    "A customer’s request contradicts what the record says."
   ]
  },
  {
   "type": "paragraph",
   "text": "Ask in a way that confirms rather than interrogates. “Last time we sent the Tamil guide for this site. Shall we do the same?” takes the customer a second to answer and keeps the record current. Asking every time defeats the purpose of remembering. Never asking means the record will eventually be wrong without anyone noticing."
  },
  {
   "type": "paragraph",
   "text": "Decide what happens when nobody confirms. A site preference can lapse when the site closes or its contact leaves. A personal preference can stay until the person changes it, provided they can see and change it themselves."
  },
  {
   "type": "heading",
   "id": "section-5",
   "text": "A worked example: recording the site preference"
  },
  {
   "type": "paragraph",
   "text": "Suppose the customer chooses the second reply. In this illustrative record, every line answers one of the four questions:"
  },
  {
   "type": "table",
   "rows": [
    [
     "Field",
     "Example entry"
    ],
    [
     "Preference",
     "Installation guide language: Tamil"
    ],
    [
     "Applies to",
     "The customer’s second plant (site record, not the company account)"
    ],
    [
     "Requested by",
     "Site maintenance lead, by email"
    ],
    [
     "Used for",
     "Installation guides included with deliveries to this site"
    ],
    [
     "Not used for",
     "Invoices, contracts or promotional email"
    ],
    [
     "Check again",
     "When the next installation is booked, or if the site contact changes"
    ]
   ]
  },
  {
   "type": "paragraph",
   "text": "The colleague planning next quarter’s delivery can now act without searching old emails, and can explain the choice if the customer asks. Nothing in the record suggests the customer wants Tamil invoices or Tamil newsletters."
  },
  {
   "type": "paragraph",
   "text": "Some businesses need the same preference to reach several systems: the order platform, the service desk and a customer portal. That is where a customer data platform can help, although the scope decision still has to be made first. The [comparison of composable and traditional CDPs](/ideas-hub/composable-cdp-vs-traditional-cdp) looks at that choice, and our [data intelligence and activation](/growth-systems/data-intelligence-activation) work covers how customer data is organised and used."
  },
  {
   "type": "heading",
   "id": "section-6",
   "text": "Try the simpler option first"
  },
  {
   "type": "paragraph",
   "text": "There is a simpler option worth trying first. Include links to all available languages with every installation guide. Give them equal prominence. Put the language names in the languages themselves so the installer can recognise the right one."
  },
  {
   "type": "paragraph",
   "text": "The W3C’s internationalisation guidance makes the same point about language menus: write each option in its own language, so a link to the French edition reads [“français”](https://www.w3.org/International/questions/qa-navigation-select) rather than “French”. An installer looking for Tamil will spot தமிழ் faster than a word in English."
  },
  {
   "type": "paragraph",
   "text": "If that works, you have improved the next installation and saved the customer another call. You may also have saved the business a field it would otherwise have had to maintain indefinitely."
  },
  {
   "type": "paragraph",
   "text": "Measure the result with the question that started this: does the same customer still have to ask? If repeat requests stop, the simpler option was enough. If one site keeps asking, record that site’s preference. If individuals keep asking across sites, give people a preference they can manage themselves."
  }
 ]
};
