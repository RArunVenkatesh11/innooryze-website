// The twelve checks on /website-to-crm-check, three for each stage of the homepage enquiry path. Each is a question a
// business can answer about itself and a way to test it. They extend the method in the Ideas Hub article
// website-to-crm-lead-capture; they are guidance, not a benchmark, so the page reports open checks and never a score.
export const checkStages = [
 {name: 'Received', intro: 'The buyer pressed send. Is the request safe?', checks: [
  ['Is every request saved before the website says thank you?', 'Send a test enquiry, then find the saved copy without opening your inbox.'],
  ['Does each request get its own reference?', 'Send two requests from the same address. You should see two references, not one overwritten record.'],
  ['Does the buyer find out when something fails?', 'Attach a file that is too large. The form should say so while the buyer still has the file to hand.']
 ]},
 {name: 'In the CRM', intro: 'The request left the website. Did it arrive?', checks: [
  ['Can you match website requests to CRM records one by one?', 'Take one day and compare references. Matching totals can hide one lost request and one duplicate.'],
  ['Are failed deliveries kept and tried again?', 'Ask to see the list of failed deliveries. If nobody can show one, you do not know how many there are.'],
  ['Can you retry without creating a duplicate?', 'In a test CRM, deliver the same reference twice. It should still be one active request.']
 ]},
 {name: 'With an owner', intro: 'The record exists. Is it anyone’s job?', checks: [
  ['Does every request have a named person?', 'Filter this month’s enquiries for a blank owner or a shared queue.'],
  ['Does someone receive the requests that match no rule?', 'Send a test for an unusual product or territory and see whose name appears.'],
  ['Is there cover when the owner is away?', 'Pick someone on leave this month and look at what happened to their new enquiries.']
 ]},
 {name: 'Useful reply', intro: 'Someone owns it. Did the buyer hear something useful?', checks: [
  ['Do you time the first useful reply, not the automatic receipt?', 'Check which message your response report counts. A receipt can make every number look perfect.'],
  ['Does the first reply use what the buyer already said?', 'Read five recent replies. Count how many ask for something that was in the enquiry.'],
  ['Does a late reply go back to a person?', 'Find your oldest unanswered enquiry and ask who was told about it.']
 ]}
];
