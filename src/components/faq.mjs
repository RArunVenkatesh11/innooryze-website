import {faqs} from '../content/faqs.mjs';
import {esc, link} from './layout.mjs';

// A small disclosure list in the capability-editorial layout the service pages already use: eyebrow and heading
// on the left, divider-ruled rows on the right. Each question is a real <button> inside an <h3> (the WAI-ARIA
// accordion pattern); answers stay in the HTML so they are readable without JavaScript and match the schema.
export function faqSection(route) {
 const items = faqs[route]; if (!items) return '';
 const key = route.split('/').pop() || 'home';
 return `<section class="capability-editorial faq-section section-pad" aria-labelledby="faq-${key}-title"><div><p class="eyebrow">FAQ</p><h2 id="faq-${key}-title">Frequently asked questions</h2></div><div class="faq-list">${items.map(([q, a, more], i) => {
  const id = `faq-${key}-${i + 1}`;
  return `<div class="faq-item"><h3><button type="button" class="faq-toggle" id="${id}-q" aria-expanded="false" aria-controls="${id}-a"><span>${esc(q)}</span><span class="faq-sign" aria-hidden="true"></span></button></h3><div class="faq-answer" id="${id}-a" role="region" aria-labelledby="${id}-q"><div><p>${esc(a)}</p>${more ? link(more[0], esc(more[1])) : ''}</div></div></div>`;
 }).join('')}</div></section>`;
}
