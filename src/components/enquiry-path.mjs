import {link} from './layout.mjs';

// Homepage enquiry path: the worked example from the Ideas Hub article "The form said thank you" (website-to-crm-lead-capture),
// drawn as one line per enquiry. The figures below are that article's and must stay equal to it; they are an example, not
// client results or a benchmark, and the section says so. Both views are in the HTML and switch with radio inputs and CSS,
// so the comparison works without JavaScript. public/enquiry.js adds the volume slider and pauses off-screen motion.
export const enquiryExample = {
 received: 40,
 answered: 29,
 stages: [
  {name: 'Received', count: 40, today: 'The website saved every request and thanked every buyer.', connected: 'Each request is saved in the buyer’s own words, with a reference number to follow.'},
  {name: 'In the CRM', count: 36, today: 'Four never arrived. A field was rejected or a connection failed, and nobody was told.', connected: 'Failed deliveries are kept, retried and checked by reference, so a retry does not create a duplicate.'},
  {name: 'With an owner', count: 32, today: 'Four more arrived with no name against them. No rule matched the product or territory.', connected: 'Routing follows product and territory. A named person receives anything that matches no rule.'},
  {name: 'Useful reply', count: 29, today: 'Three had an owner but no useful reply. Someone was on leave, or a handover was missed.', connected: 'LeadRyze AI can answer first and collect the details. A late reply goes back to a person.'}
 ]
};
const {received, answered, stages} = enquiryExample;
const round = n => Number(n.toFixed(1));

// Lanes enter spread out and gather into one bus. Lanes 0 to 28 run through; the rest leave at the stage that loses them,
// so the lowest lanes leave first and no line crosses another.
const entry = lane => {const from = round(6 + lane * 7.2), to = round(26 + lane * 5.6); return {to, start: `M0 ${from}C110 ${from} 150 ${to} 250 ${to}H`};};
const through = lane => entry(lane).start + 1240;
const leaving = stages.slice(1).flatMap((stage, i) => Array.from({length: stages[i].count - stage.count}, (_, k) => ({lane: stage.count + k, k, x: 310 * (i + 1)})));
const lost = leaving.map(({lane, k, x}) => {
 const {start, to} = entry(lane), cx = x + 96 + k * 34, cy = 352 - k * 13;
 return {path: `${start}${x}C${x + 60} ${to} ${cx} ${round(to + 20)} ${cx} ${cy}`, cx, cy};
});
const caught = leaving.map(({lane, x}) => {
 const {start, to} = entry(lane), cx = x + 125, cy = round(to + 62);
 return {path: `${start}${x}C${x + 50} ${to} ${x + 55} ${cy} ${cx} ${cy}S${x + 205} ${to} ${x + 255} ${to}H1240`, cx, cy};
});
const branch = items => items.map(i => `<path d="${i.path}"/>`).join('') + items.map(i => `<circle cx="${i.cx}" cy="${i.cy}" r="4.5"/>`).join('');
const lanes = Array.from({length: answered}, (_, lane) => lane);
const pulses = lanes.filter(lane => lane % 3 === 0).map((lane, i) => `<path d="${through(lane)}" pathLength="100" style="--delay:${-round(i * 1.7 % 9)}s"/>`).join('');
const diagram = `<svg class="path-lanes" viewBox="0 0 1240 372" preserveAspectRatio="none" aria-hidden="true" focusable="false"><g class="lane-through">${lanes.map(lane => `<path d="${through(lane)}"/>`).join('')}</g><g class="lane-lost">${branch(lost)}</g><g class="lane-caught">${branch(caught)}</g><g class="lane-pulse">${pulses}</g></svg>`;

// Phones show the same forty enquiries as a row of marks per stage: kept, lost here, or lost earlier.
const ticks = (count, before) => `<div class="path-ticks" style="--kept:${count / received * 100}%" aria-hidden="true">${Array.from({length: received}, (_, i) => i < count ? '<i></i>' : i < before ? '<i class="gone"></i>' : '<i class="past"></i>').join('')}</div>`;
const stage = ({name, count, today, connected}, i) => {
 const before = i ? stages[i - 1].count : count, gap = before - count;
 return `<li><div class="path-count"><strong>${count}</strong>${gap ? `<span class="on-today">${gap} lost</span><span class="on-connected">${gap} flagged</span>` : ''}</div><h3>${name}</h3>${ticks(count, before)}<p class="on-today">${today}</p><p class="on-connected">${connected}</p></li>`;
};

export function enquiryPath() {
 return `<section class="enquiry-path section-pad" id="enquiry-path" aria-labelledby="enquiry-path-title"><div class="path-head"><h2 id="enquiry-path-title">Forty enquiries came in. Eleven buyers never got a useful reply.</h2><p>In this worked example, the website, the CRM and the sales team each did their part. The gaps were in between, which is where we work.</p></div>
<input class="path-choice" type="radio" name="path-view" id="path-today" checked><input class="path-choice" type="radio" name="path-view" id="path-connected"><div class="path-switch"><label for="path-today">Tools on their own</label><label for="path-connected">One connected system</label></div>
<div class="path-body"><ol class="path-stages">${stages.map(stage).join('')}</ol>${diagram}</div>
<div class="path-yours"><div class="path-slider"><label for="path-volume">Enquiries you get in a month: <output id="path-volume-out" for="path-volume">${received}</output></label><input type="range" id="path-volume" min="10" max="500" step="10" value="${received}" data-received="${received}" data-missed="${received - answered}"></div><p class="path-result" aria-live="polite"><strong id="path-missed">${received - answered}</strong><span>buyers a month without a useful reply, at the same rate</span></p><div class="path-actions">${link('/contact?interest=MarTech%20Consulting%20%26%20Enablement', 'Find your gaps with us', 'button button-cyan')}${link('/ideas-hub/website-to-crm-lead-capture', 'Trace it yourself')}</div></div>
<p class="path-note">Worked example from our Ideas Hub, not an industry benchmark. Your own rate will differ.</p></section>`;
}
