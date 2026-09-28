// FAQ disclosure: each question button opens or closes its own answer. Several can be open at once.
// Without JavaScript every answer is shown (see the scripting:none rule in the stylesheet).
export function initFaq() {
 document.querySelectorAll('.faq-toggle').forEach(button => {
  const item = button.closest('.faq-item'), answer = document.getElementById(button.getAttribute('aria-controls'));
  if (!item || !answer) return;
  const set = open => { button.setAttribute('aria-expanded', String(open)); item.classList.toggle('is-open', open); answer.inert = !open; };
  set(false);
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
 });
}
