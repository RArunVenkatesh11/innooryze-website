// Leaders shown on the About page. The owner chose these two people on 24 December 2026. Names, titles and LinkedIn
// profiles come from the approved bylines in authors.mjs. A bio states only what this site already shows about the
// person: career history, qualifications and years of experience need the person's own approved wording first.
import {authors} from './authors.mjs';

export const leaders = [
 {
  authorId: 'karpagavalli',
  ...authors.karpagavalli,
  bio: 'Karpagavalli writes about the decisions that come before the technology: which customer details are worth keeping, who should look after them and which work an AI agent can be trusted to do.'
 },
 {
  authorId: 'kavya',
  ...authors.kavya,
  bio: 'Kavya writes about the path from a first enquiry to a useful reply: where website leads go missing on the way to the CRM, and what an AI agent should ask before a colleague takes over.'
 }
];
