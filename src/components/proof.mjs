import {work} from '../site.mjs';
import {caseStudies} from '../content/case-studies.mjs';
import {esc, link} from './layout.mjs';
import {clientLogo} from './client-logo.mjs';

// Client evidence reused outside the case pages. Every figure and quotation is read from the approved case record, so a
// correction there reaches each place it appears.
const client = slug => work.find(w => w.slug === slug);
const casePath = w => '/work/' + (w.route || w.slug);
const {proof, testimonial} = caseStudies.dynalektric;
const measured = proof.filter(([value]) => /\d/.test(value));
// Functions, not constants: layout.mjs imports this module, so its helpers are not ready while this file loads.
const figures = () => measured.map(([value, label]) => `<div><dt>${esc(value)}</dt><dd>${esc(label)}</dd></div>`).join('');
// One complete sentence of the approved testimonial, unaltered. The build stops if the approved text no longer has it.
const quote = 'The website has a modern, professional, and well-structured appearance that effectively represents our brand, products, and capabilities.';
if (!testimonial.quote[0].includes(quote)) throw Error('The homepage quotation is no longer part of the approved Dynalektric testimonial');

const clientLogos = () => ['dynalektric', 'qualtura', 'treffer-technologies'].map(client).map(w => `<a href="${casePath(w)}" aria-label="${esc(w.name)} case study">${clientLogo(w.logo)}</a>`).join('');

export const proofBand = () => `<section class="proof-band section-pad" aria-labelledby="proof-title"><h2 id="proof-title">What changed for Dynalektric</h2><div class="proof-figures"><dl>${figures()}</dl><p class="proof-note">Figures confirmed by Dynalektric.</p></div><figure><blockquote><p>“${esc(quote)}”</p></blockquote><figcaption>${esc(testimonial.name)}, ${esc(testimonial.role)}, Dynalektric</figcaption>${link('/work/dynalektric', 'Read the case study')}</figure><div class="proof-clients"><span>Clients include</span>${clientLogos()}</div></section>`;

export const clientRow = () => `<section class="client-row section-pad" aria-label="Clients"><p>Clients include</p>${clientLogos()}</section>`;

export const workFacts = {
 'dynalektric': measured.map(([value, label]) => `${value} ${label === 'Net-new RFQs' ? 'net-new RFQs' : label.toLowerCase()}.`).join(' '),
 'qualtura': 'Approximately six pages in approximately one month, connected to Zoho.'
};

const evidence = () => ({
 'dynalektric': `<dl>${figures()}</dl><p>A clearer product structure and enquiry journey for an industrial electrical manufacturer. Figures confirmed by the client.</p>`,
 'qualtura': '<p>A responsive site of approximately six pages, delivered in approximately one month, with the enquiry journey connected to Zoho.</p>',
 // On the MarTech page the same engagement is shown for its integration, not its page count.
 'qualtura-integration': '<p>A website enquiry journey connected to Zoho, as part of a new responsive site.</p>',
 'treffer-technologies': '<p>CRM strategy, MarTech strategy and enablement, shaping a connected operating direction for customer engagement.</p>'
});
export const evidenceSection = (slugs, variant = '') => `<section class="evidence section-pad"><h2>What this looks like for a client</h2><div class="evidence-list">${slugs.map(client).map(w => `<article>${clientLogo(w.logo)}${evidence()[w.slug + variant] || evidence()[w.slug]}${link(casePath(w), `Read the ${esc(w.name)} case`)}</article>`).join('')}</div></section>`;
