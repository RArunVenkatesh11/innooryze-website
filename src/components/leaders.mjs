import {leaders} from '../content/leaders.mjs';
import {articles} from '../content/articles/index.mjs';
import {esc} from './layout.mjs';
import {arrowUpRight} from './icons.mjs';

// Each person's published articles, newest first, so the list keeps itself up to date.
const writing = person => {
 const own = articles.filter(a => a.authorId === person.authorId);
 if (!own.length) return '';
 return `<h4>From the Ideas Hub</h4><ul>${own.map(a => `<li><a href="/ideas-hub/${a.slug}">${esc(a.title)}</a></li>`).join('')}</ul>`;
};

const profile = p => `<article><h3>${esc(p.name)}</h3><p class="leader-role">${esc(p.title)}</p><p class="leader-bio">${esc(p.bio)}</p>${writing(p)}<a class="text-link" href="${esc(p.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.name)} on LinkedIn (opens in a new tab)">LinkedIn <span aria-hidden="true">${arrowUpRight()}</span></a></article>`;

export const leadersSection = () => `<section class="leaders section-pad" id="leadership" aria-labelledby="leaders-title"><h2 id="leaders-title">Who leads the work</h2><div class="leader-list">${leaders.map(profile).join('')}</div></section>`;
