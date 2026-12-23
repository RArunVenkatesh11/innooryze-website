// Website to CRM check (/website-to-crm-check). Answers stay in this page: nothing is stored or sent.
// The first stage with an open check is where to look first, because later stages depend on it.
export function summarise(stages) {
 const all = stages.flatMap(stage => stage.answers), answered = all.filter(Boolean).length, confirmed = all.filter(a => a === 'yes').length;
 const first = stages.find(stage => stage.answers.some(a => a && a !== 'yes'));
 return {total: all.length, answered, confirmed, open: answered - confirmed, first: first?.name || ''};
}
export function initEnquiryCheck() {
 const form = document.querySelector('.crm-check form');
 if (!form) return;
 const sections = [...form.querySelectorAll('.check-stage')], title = form.querySelector('[data-check-title]'), text = form.querySelector('[data-check-text]');
 const list = form.querySelector('[data-check-list]'), copy = form.querySelector('[data-check-copy]'), bar = form.querySelector('.check-progress');
 const rows = sections.map(section => [...section.querySelectorAll('fieldset')]);
 const valueOf = row => row.querySelector('input:checked')?.value || '';
 const openChecks = () => sections.flatMap((section, i) => rows[i].filter(row => ['no', 'unsure'].includes(valueOf(row))).map(row => ({stage: section.dataset.stage, row, question: row.querySelector('.check-question').textContent, test: row.querySelector('.check-test').textContent})));
 function update() {
  const s = summarise(sections.map((section, i) => ({name: section.dataset.stage, answers: rows[i].map(valueOf)})));
  sections.forEach((section, i) => rows[i].forEach(row => {row.dataset.answer = valueOf(row);}));
  bar.style.setProperty('--done', `${s.answered / s.total * 100}%`);
  if (!s.answered) return;
  const left = s.total - s.answered;
  title.textContent = s.first ? `Look first at: ${s.first}` : left ? 'Nothing open so far' : 'All twelve confirmed';
  text.textContent = `${s.confirmed} of ${s.total} confirmed, ${s.open} open${left ? `, ${left} to answer` : ''}.`;
  list.replaceChildren(...openChecks().map(({question, row}) => {
   const item = document.createElement('li'), jump = document.createElement('a');
   jump.href = `#${row.id}`; jump.textContent = question; item.append(jump); return item;
  }));
  copy.hidden = !s.open;
 }
 form.addEventListener('change', update);
 form.addEventListener('submit', event => event.preventDefault());
 copy.addEventListener('click', async () => {
  const lines = openChecks().map(({stage, question, test}) => `${stage}: ${question}\n${test}`).join('\n\n');
  try {await navigator.clipboard.writeText(`Website to CRM check: open items\n\n${lines}`); copy.textContent = 'Copied';}
  catch {copy.textContent = 'Copying is blocked here';}
  setTimeout(() => {copy.textContent = 'Copy open checks';}, 2400);
 });
 form.classList.add('is-ready');
 update();
}
