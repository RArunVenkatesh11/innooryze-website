// Homepage enquiry path: the volume slider, and motion only while the section is on screen.
// The two views switch with radio inputs and CSS alone, so they work without this module.
export const missedAt = (volume, missed, received) => Math.round(volume * missed / received);
export function initEnquiryPath() {
 const section = document.getElementById('enquiry-path');
 if (!section) return;
 const slider = section.querySelector('#path-volume'), volume = section.querySelector('#path-volume-out'), result = section.querySelector('#path-missed');
 const update = () => {
  volume.textContent = slider.value;
  result.textContent = missedAt(Number(slider.value), Number(slider.dataset.missed), Number(slider.dataset.received));
  slider.style.setProperty('--fill', `${(slider.value - slider.min) / (slider.max - slider.min) * 100}%`);
 };
 slider.addEventListener('input', update);
 update();
 new IntersectionObserver(entries => section.classList.toggle('is-near', entries.at(-1).isIntersecting)).observe(section);
}
