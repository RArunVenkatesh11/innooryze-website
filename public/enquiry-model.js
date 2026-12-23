// The worked examples behind the homepage path, free of the page so the build, the browser and the tests share them.
// Each story follows forty people through four stages and belongs to one approved capability. Every person, request and
// number is invented for the example. The enquiry figures belong to the Ideas Hub article "The form said thank you" and
// must stay equal to it. {people} and {person} take the word the chosen kind of business uses.
export const businesses = {
 any: {label: 'Any business', person: 'customer', people: 'customers'},
 shop: {label: 'Shop or online store', person: 'shopper', people: 'shoppers'},
 services: {label: 'Professional services', person: 'client', people: 'clients'},
 education: {label: 'School or training', person: 'student', people: 'students'},
 health: {label: 'Clinic or healthcare', person: 'patient', people: 'patients'},
 travel: {label: 'Travel and hospitality', person: 'guest', people: 'guests'},
 industry: {label: 'Manufacturing and B2B', person: 'buyer', people: 'buyers'}
};

export const stories = {
 visitors: {
  tab: 'Visitors leave', service: 'Experience Design & Enablement', href: '/growth-systems/experience-design-enablement',
  title: 'Forty {people} came ready to act. Eighteen left without finishing.',
  lost: 'left', caught: 'kept', arrived: 'Found it, started, finished.', rescued: 'Kept, and finished.',
  volume: 'Visitors ready to act in a month', result: '{people} a month leave without finishing, at the same rate', clear: 'leave for these three reasons. Some will still change their mind.',
  stages: [
   {name: 'Arrived', count: 40, today: 'They came to your website or app with something they wanted to do.', connected: 'The design starts from what {people} come to do, not from the menu.'},
   {name: 'Found the page', count: 33, today: 'Seven could not find it. The menu used internal names, or search came back empty.', fix: 'Build pages around real tasks', connected: 'Pages and search use the words {people} use, so the right page is easy to reach.',
    title: 'Could not find it.', kept: 'The page used their own words, so they found it.', reasons: ['The menu used a name only your team knows.', 'Search returned nothing.', 'The page existed, but nothing linked to it.', 'Two pages said different things.']},
   {name: 'Started', count: 27, today: 'Six found the page but did not begin. It was slow, or left a question open.', fix: 'Answer the doubt on the page', connected: 'The page is quick on a phone and answers the question that stops people.',
    title: 'Found it, then left.', kept: 'The page answered their question, so they began.', reasons: ['The page took too long on a phone.', 'One question was left unanswered.', 'It was not clear what would happen next.']},
   {name: 'Finished', count: 22, today: 'Five began and gave up. The form asked too much, or broke on a phone.', fix: 'Ask for less, save progress', connected: 'Short steps work on any screen and keep what was already entered.',
    title: 'Started, then gave up.', kept: 'The steps were short and nothing was lost, so they finished.', reasons: ['The form asked for too much.', 'A button did not work on a phone.', 'An error cleared everything they had typed.']}
  ],
  asks: {
   any: ['wanted to compare two options', 'wanted to check a price', 'was ready to book', 'needed to change some details'],
   shop: ['wanted the same shoes in another size', 'was ready to pay', 'wanted to check the returns policy', 'was looking for a gift'],
   services: ['wanted to see who would handle the work', 'was ready to book a first call', 'wanted to compare two services', 'needed to upload a document'],
   education: ['wanted to check the entry requirements', 'was ready to apply', 'wanted to compare two courses', 'needed the term dates'],
   health: ['wanted to book an appointment', 'wanted to find the right clinic', 'needed to register', 'wanted to check opening hours'],
   travel: ['was ready to book a room', 'wanted to check a family rate', 'wanted to add a late checkout', 'needed directions'],
   industry: ['wanted a data sheet', 'was ready to request a quote', 'wanted to compare two models', 'needed a spare part']
  }
 },
 enquiries: {
  tab: 'Enquiries get lost', service: 'MarTech Consulting & Enablement', href: '/growth-systems/martech-consulting-enablement',
  title: 'Forty {people} got in touch. Eleven never got a useful reply.',
  lost: 'lost', caught: 'caught', arrived: 'Answered by a person.', rescued: 'Caught, and answered.',
  volume: 'Enquiries you get in a month', result: '{people} a month without a useful reply, at the same rate', clear: 'slip through unseen. A person still has to reply.',
  stages: [
   {name: 'Received', count: 40, today: 'The website saved every request and thanked everyone.', connected: 'Each request is saved in the {person}’s own words, with a reference number to follow.'},
   {name: 'In the CRM', count: 36, today: 'Four never arrived. A field was rejected or a connection failed, and nobody was told.', fix: 'Keep and retry failed deliveries', connected: 'Failed deliveries are kept, retried and checked by reference, so a retry does not create a duplicate.',
    title: 'Never reached the CRM.', kept: 'The failed delivery was kept and retried, so it still arrived once.', reasons: ['The CRM rejected one field. The website still said thank you.', 'The connection timed out and nobody was told.', 'A required field was empty, so no record was created.', 'The attachment was too large and the whole request was dropped.']},
   {name: 'With an owner', count: 32, today: 'Four more arrived with no name against them. No rule matched the request.', fix: 'Give every request a named person', connected: 'Clear rules choose the owner. A named person receives anything that matches no rule.',
    title: 'Nobody’s name on it.', kept: 'It matched no rule, so it went to the person who covers those.', reasons: ['No rule matched the request.', 'The location was blank.', 'The rule pointed to someone who had left.', 'It sat in a shared inbox that each team thought the other was watching.']},
   {name: 'Useful reply', count: 29, today: 'Three had an owner but no useful reply. Someone was on leave, or a handover was missed.', fix: 'Answer first, flag late replies', connected: 'LeadRyze AI can answer first and collect the details. A late reply goes back to a person.',
    title: 'No useful reply.', kept: 'The reply was late, so it was flagged and a person picked it up.', reasons: ['The owner was on leave.', 'It was missed in a handover.', 'The automatic receipt was counted as the reply.']}
  ],
  asks: {
   any: ['asked for a quote', 'asked for a call back', 'asked about dates', 'came back with a new request'],
   shop: ['asked about a large order', 'asked if an item would be back in stock', 'asked about a gift for fifty people', 'reported a damaged parcel'],
   services: ['asked for a proposal', 'asked for a first call', 'asked about a deadline', 'was sent by an existing client'],
   education: ['asked about a course place', 'asked about fees', 'asked for a campus visit', 'asked about evening classes'],
   health: ['asked for a new appointment', 'asked about a treatment', 'asked for a call back', 'asked which clinic to visit'],
   travel: ['asked about a wedding party', 'asked for a group rate', 'asked about an accessible room', 'asked to extend a stay'],
   industry: ['needed a replacement part', 'sent a drawing to check', 'asked for a site visit', 'asked about delivery dates']
  }
 },
 messages: {
  tab: 'Wrong messages go out', service: 'Data Intelligence & Activation', href: '/growth-systems/data-intelligence-activation',
  title: 'Forty {people} were due a message. Fifteen got the wrong one, or none.',
  lost: 'missed', caught: 'put right', arrived: 'The right message, once.', rescued: 'Put right, and sent once.',
  volume: 'People you message in a month', result: '{people} a month who get the wrong message or none, at the same rate', clear: 'missed for these three reasons. Not everyone will answer.',
  stages: [
   {name: 'Due a message', count: 40, today: 'Each one had done something worth a reply, a reminder or a thank you.', connected: 'The events that deserve a message are agreed and recorded the same way everywhere.'},
   {name: 'One clear record', count: 34, today: 'Six appeared more than once. Each system knew half the story.', fix: 'Join records into one profile', connected: 'Agreed rules join the records. Doubtful matches wait for a person.',
    title: 'One person, two records.', kept: 'The two records were joined, so the history was complete.', reasons: ['Two email addresses made two people.', 'The shop and the CRM spelled the name differently.', 'An old import had created a copy.']},
   {name: 'In the right group', count: 29, today: 'Five sat in the wrong group. The list was old, or a recent change never reached it.', fix: 'Keep groups up to date', connected: 'Groups change when the {person} does, and people leave them on time.',
    title: 'In the wrong group.', kept: 'The group updated the same day, so they were in the right one.', reasons: ['The list was exported last month.', 'A recent change never reached the list.', 'Nobody had set a rule for leaving the group.']},
   {name: 'Right message', count: 25, today: 'Four got a message that no longer fitted, or had asked not to get it.', fix: 'Check once more before sending', connected: 'Each message checks permission and the latest activity before it goes.',
    title: 'The wrong message.', kept: 'A last check caught it, so the message was corrected first.', reasons: ['They had already done what the message asked.', 'They had asked not to be contacted.', 'Two campaigns reached them on the same day.']}
  ],
  asks: {
   any: ['was due a reminder', 'had just bought something', 'had not been back for a while', 'had changed their preferences'],
   shop: ['left a full basket', 'had just bought a coat', 'had not ordered since spring', 'joined the loyalty scheme'],
   services: ['was due a yearly review', 'had just finished a project', 'had not been in touch for a year', 'asked for updates on one topic'],
   education: ['had started an application', 'had just enrolled', 'had finished a first course', 'asked about next year'],
   health: ['was due a check-up', 'had an appointment tomorrow', 'had missed a visit', 'asked for reminders by text'],
   travel: ['was arriving tomorrow', 'had just checked out', 'stayed every summer', 'asked for a quiet room last time'],
   industry: ['was due a service visit', 'had just taken delivery', 'reordered every quarter', 'asked for updates on one product']
  }
 },
 routine: {
  tab: 'Routine work piles up', service: 'AI Agents & Automation', href: '/ai-agents',
  title: 'Forty {people} asked for something routine. Sixteen were still waiting the next day.',
  lost: 'waiting', caught: 'moving', arrived: 'Done the same day.', rescued: 'Picked up, and done.',
  volume: 'Routine requests in a month', result: 'requests a month still waiting the next day, at the same rate', clear: 'wait for these three reasons. People still decide the unusual ones.',
  stages: [
   {name: 'Asked', count: 40, today: 'The requests came by email, form and chat, on top of the day’s work.', connected: 'Every request lands in one place, whichever way it came in.'},
   {name: 'Read and sorted', count: 35, today: 'Five sat in a shared inbox. Nobody had read them yet.', fix: 'Let an agent read and sort', connected: 'An AI agent reads each request, sorts it and passes anything unusual to a person.',
    title: 'Still unread.', kept: 'The agent read it and sent it to the right queue.', reasons: ['It arrived after the team had gone home.', 'It was buried under newer messages.', 'Each team thought the other had it.']},
   {name: 'Details complete', count: 30, today: 'Five stopped because a detail was missing or sat in another system.', fix: 'Collect the missing details', connected: 'The agent looks up what it is allowed to see and asks for the rest.',
    title: 'Waiting for a detail.', kept: 'The agent asked for the missing detail and got it.', reasons: ['A reference number was missing.', 'The answer was in a system only one person opens.', 'Someone had to ask, and forgot.']},
   {name: 'Done that day', count: 24, today: 'Six were ready but waited for someone to type them in or approve them.', fix: 'Finish the routine, ask on the rest', connected: 'The agent completes steps inside agreed limits. People approve the rest.',
    title: 'Ready, but not done.', kept: 'It was inside the agreed limits, so the agent finished it.', reasons: ['It waited for someone to type it in again.', 'The person who approves it was in meetings.', 'It was the last job on a long list.']}
  ],
  asks: {
   any: ['asked to move a booking', 'asked for a copy of an invoice', 'asked for an update', 'asked to change an address'],
   shop: ['asked where a parcel was', 'asked to swap a size', 'asked for a refund update', 'asked to change a delivery address'],
   services: ['asked for a copy of an invoice', 'asked to move a meeting', 'asked for a progress update', 'asked which documents to send'],
   education: ['asked for a timetable', 'asked for an enrolment letter', 'asked to change a class', 'asked about a payment date'],
   health: ['asked to move an appointment', 'asked for directions to the clinic', 'asked for a visit receipt', 'asked how to prepare for a visit'],
   travel: ['asked to change an arrival time', 'asked for a cot in the room', 'asked for a receipt', 'asked about parking'],
   industry: ['asked for an order update', 'asked for a certificate', 'asked to change a delivery date', 'asked for a copy of an invoice']
  }
 }
};
export const say = (text, business = 'any') => text.replace(/\{(people|person)\}/g, (_, word) => businesses[business][word]);

export const missedAt = (volume, missed, received) => Math.round(volume * missed / received);

// Stage counts once some steps are connected: someone caught at a step stays in every later stage.
export const countsWith = (received, gaps, fixed) => gaps.reduce((counts, gap, i) => [...counts, counts[i] - (fixed[i] ? 0 : gap)], [received]);
export const gapsOf = ({stages}) => stages.slice(1).map((stage, i) => stages[i].count - stage.count);

// Person n of forty: the first ones get through, and the last ones leave first, so no line crosses another.
export const stepOf = ({stages}, n) => n <= stages.at(-1).count ? 0 : stages.findIndex(stage => n > stage.count);
export function storyOf(story, n, business = 'any') {
 const step = stepOf(story, n), {person} = businesses[business], asks = story.asks[business];
 const asked = `${/^[aeiou]/.test(person) ? 'An' : 'A'} ${person} ${asks[n % asks.length]}.`;
 if (!step) return {step, asked};
 const {title, kept, reasons} = story.stages[step];
 return {step, asked, lostTitle: title, lostText: reasons[(n - story.stages[step].count - 1) % reasons.length], caughtText: kept};
}

// One line per person in a 1240 x 372 drawing. Lines enter spread out and gather into one bus.
const round = n => Number(n.toFixed(1));
const entry = lane => {const from = round(6 + lane * 7.2), to = round(26 + lane * 5.6); return {to, start: `M0 ${from}C110 ${from} 150 ${to} 250 ${to}H`};};
export function lanes(story) {
 const {stages} = story, through = lane => entry(lane).start + 1240;
 const leaving = stages.slice(1).flatMap((stage, i) => {
  const gap = stages[i].count - stage.count;
  return Array.from({length: gap}, (_, k) => ({lane: stage.count + k, spread: k * Math.min(34, 136 / (gap - 1)), rise: k * Math.min(13, 52 / (gap - 1)), step: i + 1, x: 310 * (i + 1)}));
 });
 const lost = leaving.map(({lane, spread, rise, step, x}) => {
  const {start, to} = entry(lane), cx = round(x + 96 + spread), cy = round(352 - rise);
  return {path: `${start}${x}C${x + 60} ${to} ${cx} ${round(to + 20)} ${cx} ${cy}`, cx, cy, lane, step};
 });
 const caught = leaving.map(({lane, step, x}) => {
  const {start, to} = entry(lane), cx = x + 125, cy = round(to + 62);
  return {path: `${start}${x}C${x + 50} ${to} ${x + 55} ${cy} ${cx} ${cy}S${x + 205} ${to} ${x + 255} ${to}H1240`, cx, cy, lane, step};
 });
 const branch = items => [1, 2, 3].map(step => {const own = items.filter(i => i.step === step); return `<g class="step-${step}">${own.map(i => `<path d="${i.path}" data-lane="${i.lane}"/>`).join('')}${own.map(i => `<circle cx="${i.cx}" cy="${i.cy}" r="4.5"/>`).join('')}</g>`;}).join('');
 const straight = Array.from({length: stages.at(-1).count}, (_, lane) => lane);
 const pulses = straight.filter(lane => lane % 3 === 0).map((lane, i) => `<path d="${through(lane)}" pathLength="100" style="--delay:${-round(i * 1.7 % 9)}s"/>`).join('');
 return `<g class="lane-through">${straight.map(lane => `<path d="${through(lane)}" data-lane="${lane}"/>`).join('')}</g><g class="lane-lost">${branch(lost)}</g><g class="lane-caught">${branch(caught)}</g><g class="lane-pulse">${pulses}</g><path class="lane-near" d=""/><path class="lane-follow" d="" pathLength="1"/>`;
}

// Phones show the same forty people as a row of marks per stage. A mark that is lost carries the step that loses it;
// CSS decides from that step whether the row shows it as kept, lost here, lost earlier, or caught.
const ticks = (story, count, row) => `<div class="path-ticks" style="--kept:${count / story.stages[0].count * 100}%" aria-hidden="true">${Array.from({length: story.stages[0].count}, (_, lane) => {
 const step = stepOf(story, lane + 1);
 return !step ? '<i></i>' : `<i class="step-${step}${step === row ? ' gone' : step < row ? ' past' : ''}"></i>`;
}).join('')}</div>`;
export const stageList = (story, business = 'any') => story.stages.map(({name, count, today, connected, fix}, i) => {
 const gap = i ? story.stages[i - 1].count - count : 0;
 return `<li${i ? ` class="path-step-${i}"` : ''}><div class="path-count"><strong data-count="${count}">${count}</strong>${gap ? `<span class="on-today">${gap} ${story.lost}</span><span class="on-connected">${gap} ${story.caught}</span>` : ''}</div><h3>${name}</h3>${ticks(story, count, i)}<p class="on-today">${say(today, business)}</p><p class="on-connected">${say(connected, business)}</p>${fix ? `<button type="button" class="path-fix" role="switch" aria-checked="false" data-fix="${i}" data-gap="${gap}"><i aria-hidden="true"></i><span>${fix}</span></button>` : ''}</li>`;
}).join('');
