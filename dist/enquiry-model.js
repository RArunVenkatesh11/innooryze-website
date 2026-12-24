// The four problems behind the homepage path, free of the page so the build, the browser and the tests share them.
// Each problem belongs to one approved capability and starts from a published benchmark, named and linked on the page.
// `lost` is the source's figure in 100. `leaks` holds the reasons from the source: figure, label, how many of the forty
// lines leave there, what the line says when it is followed, and the step that mends it. The visitor's own volume, the
// lines and the climb back are illustrations and the page says so. Keep every figure equal to its source.
export const LINES = 40;

export const stories = {
 visitors: {
  tab: 'Visitors leave', service: 'Experience Design & Enablement', href: '/growth-systems/experience-design-enablement',
  lost: 70, range: [100, 10000], volume: 'Baskets started in a month', headline: 'online baskets are left behind before paying',
  start: 'baskets started', end: 'paid for', arrived: 'This shopper paid', rescued: 'Back, and paid',
  leaks: [
   {figure: '40%', label: 'say extra costs were too high', lines: 14, says: 'Left: extra costs were too high', fix: 'Show the full price early'},
   {figure: '20%', label: 'say delivery was too slow', lines: 7, says: 'Left: delivery was too slow', fix: 'Give the delivery date before checkout'},
   {figure: '18%', label: 'did not want to open an account', lines: 7, says: 'Left: had to open an account', fix: 'Let people buy as a guest'}
  ],
  mended: 'Fewer surprises, and LeadRyze AI answers the last question.',
  source: {name: 'Baymard Institute', url: 'https://baymard.com/lists/cart-abandonment-rate', note: 'average of 50 studies. Reasons: US shoppers who were not just browsing.'}
 },
 enquiries: {
  tab: 'Leads drop out', service: 'MarTech Consulting & Enablement', href: '/growth-systems/martech-consulting-enablement',
  lost: 47, range: [10, 1000], volume: 'New leads in a month', headline: 'leads would wait over a day, or hear nothing',
  start: 'leads come in', end: 'answered within a day', arrived: 'This lead was answered within a day', rescued: 'Answered, and in your CRM',
  leaks: [
   {figure: '23%', label: 'are never answered', lines: 9, says: 'This lead was never answered', fix: 'LeadRyze AI answers the first question'},
   {figure: '24%', label: 'wait more than a day', lines: 10, says: 'This lead waited more than a day', fix: 'It asks what sales needs, and passes the lead to your CRM'}
  ],
  mended: 'LeadRyze AI answers first. A person follows up.',
  source: {name: 'Harvard Business Review, 2011', url: 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads', note: 'test leads sent to 2,241 US companies.'}
 },
 messages: {
  tab: 'Wrong messages go out', service: 'Data Intelligence & Activation', href: '/growth-systems/data-intelligence-activation',
  lost: 75, range: [100, 50000], volume: 'People you message', headline: 'people say they regularly get irrelevant marketing',
  start: 'people you message', end: 'the rest', arrived: 'This person got a message that fits', rescued: 'Got the right message, once',
  leaks: [
   {figure: '69%', label: 'often get the same message twice', lines: 10, says: 'Got the same message twice', fix: 'Join duplicate CRM records into one'},
   {figure: '42%', label: 'switch off when it feels irrelevant', lines: 10, says: 'Switched off', fix: 'Update the group when the customer changes'},
   {figure: '26%', label: 'of marketers trust over 75% of their CRM data', lines: 10, says: 'The CRM record was out of date', fix: 'Check the record and consent before sending'}
  ],
  mended: 'One clean CRM record. One right message.',
  source: {name: 'Optimizely, 2026', url: 'https://www.optimizely.com/company/press/uk-survey-irrelevant-marketing', note: '1,000 UK consumers. CRM figure: Validity, 2026, 500 marketers.'}
 },
 routine: {
  tab: 'Routine work piles up', service: 'AI Agents & Automation', href: '/ai-agents',
  lost: 60, range: [40, 4000], volume: 'Hours your team works in a week', headline: 'hours go on chasing, searching and switching apps',
  start: 'hours worked', end: 'left for skilled work', arrived: 'An hour of skilled work', rescued: 'Done by the agent',
  leaks: [
   {figure: '352', label: 'hours a year each, talking about work', lines: 13, says: 'An hour spent talking about work', fix: 'An agent reads and sorts each request'},
   {figure: '209', label: 'hours a year each, repeating work', lines: 7, says: 'An hour spent repeating work', fix: 'It finds the details and updates your CRM'},
   {figure: '103', label: 'hours a year each, in unneeded meetings', lines: 4, says: 'An hour in an unneeded meeting', fix: 'A person approves what matters'}
  ],
  mended: 'The agent does the chasing. People decide.',
  source: {name: 'Asana, Anatomy of Work', url: 'https://asana.com/resources/why-work-about-work-is-bad', note: 'over 10,000 knowledge workers.'}
 }
};

export const number = value => value.toLocaleString('en');

// The slider runs from 0 to 100 on a logarithmic scale and lands on round numbers (two figures).
export function volumeAt({range: [low, high]}, position) {
 const value = low * (high / low) ** (position / 100), unit = 10 ** Math.max(0, Math.floor(Math.log10(value)) - 1);
 return Math.round(value / unit) * unit;
}
export const lostOf = (story, volume) => Math.round(volume * story.lost / 100);

export const COLUMN = 310, HEIGHT = 372;
export const widthOf = story => COLUMN * (story.leaks.length + 2);

// One line per person or hour, as runs of cubic curves in a drawing 310 wide per column and 372 high. The first lines get
// through; the last ones leave first. Lines enter spread out and gather into one stream. A lost line falls to an open
// ring. Once its leak is mended it dips instead, passes an amber point and rejoins. One line per leak stays lost, so a fix
// is never drawn as perfect.
const third = (from, to) => [from, [from[0] + (to[0] - from[0]) / 3, from[1]], [from[0] + (to[0] - from[0]) * 2 / 3, from[1]], to];
export function lines(story) {
 const end = widthOf(story), owners = Array(LINES).fill(null);
 let lane = LINES - story.leaks.reduce((sum, leak) => sum + leak.lines, 0);
 for (let leak = story.leaks.length - 1; leak >= 0; leak--) for (let place = 0; place < story.leaks[leak].lines; place++) owners[lane++] = {leak, place};
 return owners.map((owner, index) => {
  const from = 6 + 7.2 * index, y = 26 + 5.6 * index, enter = [[0, from], [110, from], [150, y], [250, y]];
  const through = [enter, third([250, y], [end, y])];
  if (!owner) return {leak: -1, lost: through, mended: through};
  const x = COLUMN * (owner.leak + 1), last = story.leaks[owner.leak].lines - 1, low = y + 62;
  const ringX = x + 96 + owner.place * Math.min(34, 136 / last), ringY = 352 - owner.place * Math.min(13, 52 / last), run = third([250, y], [x, y]);
  return {
   leak: owner.leak, stays: owner.place === 1, point: [x + 125, low],
   lost: [enter, run, [[x, y], [x + 60, y], [ringX, y + 20], [ringX, ringY]]],
   mended: [enter, run, [[x, y], [x + 50, y], [x + 55, low], [x + 125, low]], [[x + 125, low], [x + 195, low], [x + 205, y], [x + 255, y]], third([x + 255, y], [end, y])]
  };
 });
}

// The columns over the lines: where people start, one button per leak, and how many are left.
export const columns = (story, volume) => `<div class="path-col path-start"><strong data-start>${number(volume)}</strong><span>${story.start}</span></div>${story.leaks.map((leak, i) => `<button type="button" class="path-col path-leak" data-leak="${i}" aria-pressed="false"><strong>${leak.figure}</strong><span>${leak.label}</span></button>`).join('')}<div class="path-col path-end"><strong data-end>${number(volume - lostOf(story, volume))}</strong><span>${story.end}</span></div>`;
export const sourceLine = ({lost, source}) => `Benchmark: ${lost} in 100. <a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.name}</a>, ${source.note} Your numbers are an illustration.`;
