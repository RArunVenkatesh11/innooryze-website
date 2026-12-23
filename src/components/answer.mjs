import {answers} from '../content/answers.mjs';
import {esc, link} from './layout.mjs';

// A question heading, an answer that can be read (or quoted) on its own, and a comparison table. On phones each table row
// becomes a small labelled group; the explicit roles keep it a table for screen readers when CSS changes its display.
export function answerSection(route) {
 const item = answers[route]; if (!item) return '';
 const key = 'answer-' + (route.split('/').pop());
 const {question, answer, caption, columns, rows, after} = item;
 return `<section class="answer section-pad" aria-labelledby="${key}"><div class="answer-head"><h2 id="${key}">${esc(question)}</h2><div><p>${esc(answer)}</p>${after ? link(after[0], esc(after[1])) : ''}</div></div><table role="table" class="answer-table"><caption>${esc(caption)}</caption><thead role="rowgroup"><tr role="row">${columns.map(c => `<th role="columnheader" scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${rows.map(row => `<tr role="row">${row.map((cell, i) => i ? `<td role="cell" data-label="${esc(columns[i])}">${esc(cell)}</td>` : `<th role="rowheader" scope="row">${esc(cell)}</th>`).join('')}</tr>`).join('')}</tbody></table></section>`;
}
