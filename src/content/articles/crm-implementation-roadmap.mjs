// Phase 1 V3 article 4. Release candidate for Week 2. Body expanded for release; title, byline, tags, metadata and image are the V3 handoff's.
// The author approved the expanded final text and named byline (owner confirmation, 22 December 2026); authorApproved stays false until the release sets it with the date. Not dated: the publication date is set only when the deployment date is confirmed. See docs/CONTENT_GUIDE.md.
export default {
 "slug": "crm-implementation-roadmap",
 "status": "release-candidate",
 "releaseOrder": 4,
 "authorId": "balaji",
 "authorApproved": false,
 "title": "Run Monday’s sales meeting from the CRM",
 "seoTitle": "CRM Implementation Roadmap",
 "metaDescription": "Use a Monday sales meeting to design your pipeline, test your customer records and find the gaps that keep people in spreadsheets.",
 "category": "MarTech",
 "type": "Workshop",
 "summary": "A practical rehearsal for a new customer relationship management system, using a single open quotation.",
 "searchIntent": "Implementation planning: sales and operations leaders preparing a CRM rollout who need to decide the order of process, records, migration and adoption work.",
 "plan": {
  "topic": "CRM implementation roadmap",
  "entity": "customer relationship management (CRM) system",
  "questions": [
   "What should a CRM implementation roadmap include, and in what order?",
   "How do I test pipeline stages and required fields before configuring a CRM?",
   "How do I check that a CRM data migration preserved owners, quotations and next actions?"
  ],
  "entities": [
   "sales pipeline",
   "required fields",
   "data migration",
   "CRM adoption",
   "sales handoff"
  ],
  "role": "supporting",
  "overlap": "Owns the sequence from sales process to CRM adoption, tested through a live sales meeting. Website-to-CRM enquiry handover belongs to website-to-crm-lead-capture."
 },
 "primaryCapability": "martech-consulting-enablement",
 "tags": [
  "crm",
  "sales-handoff",
  "quotation",
  "martech-implementation"
 ],
 "image": "/assets/images/ideas-hub/articles/crm-implementation-roadmap/article-hero.webp",
 "imageAlt": "Two colleagues compare an order with a ledger in a parts shop.",
 "imageBrief": "A shared record matters when a colleague picks up the order.",
 "imageCredit": {
  "credit": "Generated editorial illustration",
  "source": "OpenAI image generation"
 },
 "blocks": [
  {
   "type": "paragraph",
   "text": "Open the spreadsheet your sales team brings to its Monday meeting. The columns people added themselves are often the best starting point for a customer relationship management (CRM) system."
  },
  {
   "type": "paragraph",
   "text": "A CRM implementation roadmap is the order in which a team settles its sales process, its customer records, the move from old systems and the habits that keep the system current. Most roadmaps start with software features. This one starts with a meeting your team already holds, because the meeting shows which information people actually rely on to make the next decision."
  },
  {
   "type": "paragraph",
   "text": "For a first trial, invite the sales manager, the colleague who owns the quote and somebody covering for them. Give the covering colleague the keyboard. Keep the spreadsheet closed until somebody absolutely needs it."
  },
  {
   "type": "heading",
   "id": "section-0",
   "text": "Before 9.00 am | Choose one live quotation"
  },
  {
   "type": "paragraph",
   "text": "Pick a quotation that is still open, has changed at least once and involves somebody outside sales, such as stores, accounts or a technical colleague. A deal that is easy to explain will pass every test. You want one that normally needs a phone call."
  },
  {
   "type": "paragraph",
   "text": "Load that one deal, its account and its contacts into a test copy of the CRM by hand if you need to. Do not wait for a full import. The point of the first session is to find out what the record must contain, not to prove the migration tool works."
  },
  {
   "type": "list",
   "items": [
    "Bring: the spreadsheet row for the deal, the current quotation and any earlier versions, and the last email or note from the buyer.",
    "Agree three roles: the covering colleague drives, the quote owner stays silent unless asked, and the sales manager records every question that needed the owner.",
    "Leave with: a short list of missing information, one decision about each disputed field and an owner for the next change."
   ]
  },
  {
   "type": "heading",
   "id": "section-1",
   "text": "9.00 am | Find the promise"
  },
  {
   "type": "paragraph",
   "text": "Consider a distributor that marks a deal “proposal sent” as soon as a quotation leaves the building. A salesperson knows the buyer asked to revisit it after a budget meeting. The manager sees an overdue opportunity. Both are acting on the information they have. (This distributor is illustrative.)"
  },
  {
   "type": "paragraph",
   "text": "The customer relationship management (CRM) system shows a quote sent three weeks ago. Is a call overdue? Give the covering colleague a minute to answer. If they reach for the owner’s phone, find out what they hoped to read there."
  },
  {
   "type": "note",
   "label": "Write this down",
   "text": "“Buyer reviewing budget on 18 June. Call procurement on 19 June. If approval is delayed, agree a new review date.”"
  },
  {
   "type": "paragraph",
   "text": "A deal stage tells the manager where the quote sits. The sentence tells a colleague what to do tomorrow."
  },
  {
   "type": "paragraph",
   "text": "Use this to test your pipeline stages. A stage should describe something the buyer has done or agreed, not something the salesperson has sent. “Quotation sent” says little about the deal. “Buyer confirmed budget review date” tells the covering colleague when to act. If two people in the room describe the same stage differently, write down both definitions before configuring anything. That disagreement is the first item on your roadmap."
  },
  {
   "type": "heading",
   "id": "section-2",
   "text": "9.10 am | Challenge a required field"
  },
  {
   "type": "paragraph",
   "text": "Make information mandatory when a colleague can reasonably know it. Requiring a deal value before a buyer has supplied quantities encourages guesses. An honest blank with an owner is more useful than a fictional forecast."
  },
  {
   "type": "paragraph",
   "text": "Look at a field that is almost always filled in. If a suspicious number of deals close on the last day of the quarter, ask a rep to create a new opportunity without knowing the date. You may be looking at a software default disguised as a forecast."
  },
  {
   "type": "paragraph",
   "text": "Sort the fields on the deal into three groups. Required now: information the colleague creating the record always has, such as the account and the person who asked. Required later: information that becomes known at a particular stage, such as the quoted value once quantities are agreed. Optional: anything else. Several CRM platforms can make a field mandatory only when a deal moves to a given stage. HubSpot, for example, documents [required properties for a specific pipeline stage](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines). Check how your platform applies such rules to imports and automated updates. Used this way, a rule keeps early records honest without letting important gaps survive to the forecast."
  },
  {
   "type": "paragraph",
   "text": "Prefer a short list of choices over free text when the answer drives a report or a rule, such as the reason a deal was lost. Keep free text for what the next person needs to read, such as the promise in the note above. A field nobody reads within a month is a candidate for removal, not for a stricter rule."
  },
  {
   "type": "heading",
   "id": "section-3",
   "text": "9.20 am | Swap the owner"
  },
  {
   "type": "paragraph",
   "text": "Give the migration team an active account, two branches that share a name, a departed employee and a quotation revised three times. Ask them to show what survives. Check the current quote, original correspondence, account ownership and any commitments still due."
  },
  {
   "type": "paragraph",
   "text": "Agree how to handle inactive records and keep a recoverable copy of the source in line with your retention policy. Count records before and after the move. Then ask a salesperson to pick up a deal they did not create. Finding the right next action is a stronger test than matching the totals alone."
  },
  {
   "type": "paragraph",
   "text": "Run the same handful of difficult records through every rehearsal import, and decide in advance what a pass looks like:"
  },
  {
   "type": "table",
   "rows": [
    [
     "Test record",
     "What to check",
     "It passes when"
    ],
    [
     "Two branches with the same name",
     "Each branch is a separate account, or both are deliberately merged",
     "A salesperson can say which branch the open quote belongs to"
    ],
    [
     "A departed employee’s deals",
     "Every open deal has a current owner after import",
     "No open deal is left without an owner"
    ],
    [
     "A quotation revised three times",
     "The current version is marked, and earlier versions remain available",
     "The covering colleague opens the current price first time"
    ],
    [
     "A deal with a promised call",
     "The next action and its date arrive with the deal",
     "The action appears in the new owner’s task list"
    ],
    [
     "Record totals",
     "Accounts, contacts and open deals counted before and after",
     "Any difference is explained, not just reduced"
    ]
   ]
  },
  {
   "type": "paragraph",
   "text": "Ownership deserves particular attention because platforms handle it differently. HubSpot, for example, documents that records whose owner [does not match a user in HubSpot are imported without an owner](https://knowledge.hubspot.com/crm-setup/troubleshoot-import-errors). An open deal with no owner tends to stay unnoticed until the buyer chases it, so reassign departed colleagues’ work before the final import rather than afterwards."
  },
  {
   "type": "heading",
   "id": "section-4",
   "text": "9.30 am | Decide what to change"
  },
  {
   "type": "list",
   "items": [
    "If the colleague found the wrong quotation, fix version history before importing more deals.",
    "If they found the quote but missed the promise, make the next action visible beside it.",
    "If they could see the action and still had to phone the owner, find out which decision they were unable to make."
   ]
  },
  {
   "type": "paragraph",
   "text": "Each answer points to a different part of the roadmap. Version problems are a data and migration task. A hidden promise is a process and screen-layout task. A decision the colleague could not make is usually about permissions or about information held in another system, such as stock or credit status. Write each finding against the part of the roadmap it belongs to, so the team does not try to fix a process problem with another field."
  },
  {
   "type": "heading",
   "id": "section-5",
   "text": "From one meeting to a roadmap"
  },
  {
   "type": "paragraph",
   "text": "After three or four Mondays the findings tend to fall into a sequence. The order matters more than the dates: each stage depends on decisions made in the one before it."
  },
  {
   "type": "table",
   "rows": [
    [
     "Stage",
     "What it settles",
     "Done when"
    ],
    [
     "Process",
     "Pipeline stages defined by buyer actions, and what a next action must contain",
     "Two people describe every stage the same way"
    ],
    [
     "Records",
     "Required, later and optional fields; account, branch and contact rules",
     "A covering colleague can act on a deal without phoning the owner"
    ],
    [
     "Migration",
     "What moves, what is archived, how owners and quotation versions transfer",
     "A rehearsal import passes the difficult-record tests"
    ],
    [
     "Adoption",
     "The Monday meeting and daily follow-up run from the CRM",
     "Nobody has needed the spreadsheet for several meetings"
    ],
    [
     "Connections",
     "Website enquiries, quoting, email and accounts linked where the process needs them",
     "Each connection is tested with a real handover, not only a successful sync"
    ]
   ]
  },
  {
   "type": "paragraph",
   "text": "Connections come last on purpose. Linking a website form or a quoting tool to a pipeline that people do not yet trust only moves the confusion faster. When you reach that stage, trace each enquiry through to a human reply, as described in [The form said thank you. Did anyone get the enquiry?](/ideas-hub/website-to-crm-lead-capture)"
  },
  {
   "type": "heading",
   "id": "section-6",
   "text": "When the workshop tells you to wait"
  },
  {
   "type": "paragraph",
   "text": "Sometimes the honest result of the exercise is that the CRM is not the next step. If the sales manager and the quote owner cannot agree what an open deal is, configuring a platform will turn that disagreement into required fields. Settle the definitions on paper first."
  },
  {
   "type": "paragraph",
   "text": "A very small team that meets daily and rarely hands deals to one another may get more from a tidier shared spreadsheet and an agreed next-action column. The case for a CRM grows when deals change hands, when several people contact the same account or when managers need a forecast they can trust without asking around."
  },
  {
   "type": "paragraph",
   "text": "Do not choose the platform during these meetings either. The exercise tells you what the system must hold and how people will use it, which is the brief a platform evaluation needs. Our [MarTech consulting and enablement](/growth-systems/martech-consulting-enablement) work covers that selection and implementation, and the [platforms we work with](/platforms) are listed separately."
  },
  {
   "type": "heading",
   "id": "section-7",
   "text": "Measures that show the meeting has moved"
  },
  {
   "type": "paragraph",
   "text": "Logins and record counts show that people opened the system. They do not show that the system is carrying the work. Track a few measures that the Monday meeting can see for itself:"
  },
  {
   "type": "list",
   "items": [
    "Open deals with a dated next action, as a share of all open deals.",
    "Deals a covering colleague could pick up without contacting the owner, tested on one deal each week.",
    "Questions the manager had to ask outside the CRM during the meeting.",
    "Open deals with no activity for longer than your normal buying cycle."
   ]
  },
  {
   "type": "paragraph",
   "text": "Close the meeting with the smallest change on the board assigned to a person. Repeat the exercise next Monday with a different quotation."
  },
  {
   "type": "paragraph",
   "text": "Keep the spreadsheet for the comparison. When nobody has asked to open it for several meetings, find out which remaining columns still earn their place."
  }
 ]
};
