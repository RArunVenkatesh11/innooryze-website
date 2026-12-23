import {checkStages} from '../content/enquiry-check.mjs';
import {esc, link} from './layout.mjs';

// The self-check form. Every question and its test is plain HTML, so the page is useful (and readable) without JavaScript;
// public/enquiry-check.js adds the running summary. Answers are never stored or submitted.
const options = [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']];
export function enquiryCheck() {
 return `<section class="crm-check section-pad" aria-labelledby="check-title"><div class="check-intro"><h2 id="check-title">Twelve questions. Four places to look.</h2><p>Answer from memory first, then run the test under each question. “Not sure” is a useful answer: it means nobody would notice a problem there.</p></div>
<form novalidate><div class="check-stages">${checkStages.map(({name, intro, checks}, s) => `<section class="check-stage" data-stage="${esc(name)}" aria-labelledby="check-stage-${s + 1}"><header><h3 id="check-stage-${s + 1}">${esc(name)}</h3><p>${esc(intro)}</p></header>${checks.map(([question, test], i) => {
  const id = `check-${s + 1}-${i + 1}`;
  return `<fieldset id="${id}" aria-describedby="${id}-test"><legend class="check-question">${esc(question)}</legend><p class="check-test" id="${id}-test">${esc(test)}</p><div class="check-options">${options.map(([value, label]) => `<label><input type="radio" name="${id}" value="${value}"><span>${label}</span></label>`).join('')}</div></fieldset>`;
 }).join('')}</section>`).join('')}</div>
<aside class="check-result" aria-labelledby="check-result-title"><div class="check-progress" aria-hidden="true"></div><div aria-live="polite"><h3 id="check-result-title" data-check-title>Your result builds here</h3><p data-check-text>Start anywhere. Nothing you choose is stored or sent.</p></div><ul data-check-list></ul><div class="check-actions"><button type="button" class="check-copy" data-check-copy hidden>Copy open checks</button>${link('/contact?interest=MarTech%20Consulting%20%26%20Enablement', 'Fix the gaps with us', 'button button-cyan')}</div></aside></form></section>`;
}
