// Homepage path: pick a problem and a kind of business, follow one person along their line, connect the three weak steps
// one by one, and apply the example rate to a visitor's own volume. The two whole views also work with CSS alone.
// Every pointer action has a keyboard equivalent: the "Follow person" slider, the step switches and the buttons.
import {motion} from './motion.js';
import {stories, missedAt, countsWith, gapsOf, stepOf, storyOf, stageList, lanes, say} from './enquiry-model.js';

// Mixes people who get through with ones who stop at each step, so a few presses show the whole picture.
function tourOf(story) {
 const at = [0, 1, 2, 3].map(step => Array.from({length: 40}, (_, i) => i + 1).filter(n => stepOf(story, n) === step));
 return [1, 0, 2, 3, 0, 1, 2, 0, 3, 1, 0, 2, 3].map((step, i) => at[step][(i * 7 + 1) % at[step].length]);
}

export function initEnquiryPath() {
 const section = document.getElementById('enquiry-path');
 if (!section) return;
 const $ = selector => section.querySelector(selector), $$ = selector => [...section.querySelectorAll(selector)];
 const body = $('.path-body'), svg = $('.path-lanes'), comet = $('.path-comet'), stages = $('.path-stages');
 let near, line;
 const picker = $('#path-enquiry'), pickerOut = $('#path-enquiry-out'), title = $('[data-follow-title]'), text = $('[data-follow-text]'), fixThis = $('.follow-fix');
 const slider = $('#path-volume'), volume = $('#path-volume-out'), result = $('#path-missed'), resultText = $('[data-result-text]');
 const today = $('#path-today'), connected = $('#path-connected');
 const picks = $$('[name="path-story"]'), business = $('#path-business'), heading = $('[data-story-title]'), volumeLabel = $('[data-volume-label]');
 const [contact, service] = $$('.path-actions a'), received = 40;
 const fixed = [false, false, false];
 let story = stories[picks.find(p => p.checked).value], kind = business.value, tour = tourOf(story), gaps = gapsOf(story);
 let switches, counts, rows, selected = 0, turn = 0, run = 0;

 const fill = input => input.style.setProperty('--fill', `${(input.value - input.min) / (input.max - input.min) * 100}%`);
 const drawn = () => svg.getClientRects().length > 0;

 // Numbers move to their new value; with motion stopped they change at once.
 const tweens = new WeakMap();
 function setNumber(element, to, duration = 700) {
  const from = Number(element.textContent), start = performance.now();
  cancelAnimationFrame(tweens.get(element));
  if (motion.stopped() || from === to) {element.textContent = to; return;}
  const step = now => {
   const t = Math.min(1, (now - start) / duration);
   element.textContent = Math.round(from + (to - from) * (1 - (1 - t) ** 3));
   if (t < 1) tweens.set(element, requestAnimationFrame(step));
  };
  tweens.set(element, requestAnimationFrame(step));
 }

 function updateResult() {
  const missed = gaps.reduce((sum, gap, i) => sum + (fixed[i] ? 0 : gap), 0);
  volume.textContent = slider.value;
  result.textContent = missedAt(Number(slider.value), missed, received);
  resultText.textContent = missed ? say(story.result, kind) : story.clear;
  result.classList.toggle('is-clear', !missed);
  fill(slider);
 }
 function applyFixes() {
  fixed.forEach((on, i) => {section.classList.toggle(`fix-${i + 1}`, on); switches[i].setAttribute('aria-checked', String(on));});
  today.checked = !fixed.includes(true);
  connected.checked = !fixed.includes(false);
  countsWith(Number(counts[0].dataset.count), gaps, fixed).forEach((count, i) => setNumber(counts[i], count));
  updateResult();
 }
 function setFix(index, on) {fixed[index] = on; applyFixes(); if (selected) follow(selected, {from: storyOf(story, selected, kind).step === index + 1 ? .25 * (index + 1) : 1});}

 // The path element that enquiry n travels now: straight through, lost, or caught and returned.
 const laneOf = n => {
  const step = storyOf(story, n, kind).step, group = !step ? '.lane-through' : fixed[step - 1] ? '.lane-caught' : '.lane-lost';
  return svg.querySelector(`${group} [data-lane="${n - 1}"]`);
 };
 const place = point => {comet.style.left = `${point.x / 12.4}%`; const box = svg.getBoundingClientRect(); comet.style.top = `${box.top - body.getBoundingClientRect().top + point.y / 372 * box.height}px`;};

 function follow(n, {from = 0} = {}) {
  const {step, asked, lostTitle, lostText, caughtText} = storyOf(story, n, kind), stopped = step > 0 && !fixed[step - 1];
  selected = n;
  picker.value = n; pickerOut.textContent = `${n} of ${received}`; fill(picker);
  section.classList.add('is-following');
  section.classList.toggle('is-stopped', stopped);
  title.textContent = stopped ? lostTitle : step ? story.rescued : story.arrived;
  text.textContent = `${asked} ${stopped ? lostText : step ? caughtText : ''}`.trim();
  fixThis.hidden = !stopped;
  // Phones: light the same mark in every row the enquiry reaches, one row after another.
  rows.forEach((row, i) => row.querySelectorAll('i').forEach((mark, lane) => {
   mark.classList.toggle('is-followed', lane === n - 1 && (!stopped || i <= step));
   mark.classList.toggle('is-end', lane === n - 1 && stopped && i === step);
  }));
  if (!drawn()) return;
  const path = laneOf(n), length = path.getTotalLength(), id = ++run;
  line.setAttribute('d', path.getAttribute('d'));
  near.setAttribute('d', '');
  const show = t => {line.style.strokeDashoffset = 1 - t; place(path.getPointAtLength(length * t));};
  comet.classList.remove('has-arrived');
  if (motion.stopped() || from >= 1) {show(1); comet.classList.add('has-arrived'); return;}
  const start = performance.now(), duration = 1700 * (stopped ? step / 4 + .2 : 1) * (1 - from);
  const advance = now => {
   if (id !== run) return;
   const t = Math.min(1, (now - start) / duration), eased = t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
   show(from + (1 - from) * eased);
   if (t < 1) requestAnimationFrame(advance); else comet.classList.add('has-arrived');
  };
  requestAnimationFrame(advance);
 }

 // Desktop and tablet: the line nearest the pointer lights up, and a press follows it.
 const samples = new Map();
 const sample = path => {
  const key = path.getAttribute('d');
  if (!samples.has(key)) {const length = path.getTotalLength(); samples.set(key, Array.from({length: 64}, (_, i) => path.getPointAtLength(length * i / 63)));}
  return samples.get(key);
 };
 function nearest(event) {
  const box = svg.getBoundingClientRect(), sx = box.width / 1240, sy = box.height / 372, x = event.clientX - box.left, y = event.clientY - box.top;
  if (y < -14 || y > box.height + 14 || x < 0 || x > box.width) return 0;
  let best = 0, distance = 30;
  for (let n = 1; n <= received; n++) {
   const points = sample(laneOf(n));
   for (let i = 1; i < points.length; i++) {
    // Distance to each short segment, so long straight runs are as easy to reach as curves.
    const ax = points[i - 1].x * sx, ay = points[i - 1].y * sy, dx = points[i].x * sx - ax, dy = points[i].y * sy - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))), d = Math.hypot(x - ax - t * dx, y - ay - t * dy);
    if (d < distance) {distance = d; best = n;}
   }
  }
  return best;
 }
 let queued = false;
 body.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch' || queued || !drawn()) return;
  queued = true;
  requestAnimationFrame(() => {
   queued = false;
   const n = event.target.closest('button') ? 0 : nearest(event);
   body.classList.toggle('is-near-line', n > 0);
   near.setAttribute('d', n && n !== selected ? laneOf(n).getAttribute('d') : '');
  });
 });
 body.addEventListener('pointerleave', () => {near.setAttribute('d', ''); body.classList.remove('is-near-line');});
 body.addEventListener('click', event => {
  if (event.target.closest('button') || !drawn()) return;
  const n = nearest(event);
  if (n) follow(n);
 });

 // Phones: press or slide along a row of marks. Vertical swipes still scroll the page (touch-action: pan-y).
 const pickMark = event => {
  const row = event.target.closest('.path-ticks');
  if (!row) return;
  const box = row.getBoundingClientRect(), n = Math.max(1, Math.min(received, Math.ceil((event.clientX - box.left) / box.width * received)));
  if (n !== selected) follow(n);
 };
 stages.addEventListener('pointermove', event => {if (event.buttons || event.pointerType === 'touch') pickMark(event);});
 stages.addEventListener('click', pickMark);

 picker.addEventListener('input', () => follow(Number(picker.value), {from: 1}));
 picker.addEventListener('change', () => follow(Number(picker.value)));
 // The story bar stays in view on phones only after the visitor has started following enquiries.
 for (const type of ['pointerdown', 'keydown']) $('.path-play').addEventListener(type, () => section.classList.add('is-picked'), {once: true});
 $('.follow-send').addEventListener('click', () => follow(tour[turn++ % tour.length]));
 fixThis.addEventListener('click', () => {setFix(storyOf(story, selected, kind).step - 1, true); $('.follow-send').focus({preventScroll: true});});
 stages.addEventListener('click', event => {
  const control = event.target.closest('.path-fix');
  if (control) setFix(switches.indexOf(control), !fixed[switches.indexOf(control)]);
 });
 [today, connected].forEach(input => input.addEventListener('change', () => {fixed.fill(connected.checked); applyFixes(); if (selected) follow(selected, {from: 1});}));
 slider.addEventListener('input', updateResult);

 // Another problem or kind of business: the same forty lines, redrawn with that story's steps and words.
 const collect = () => {switches = $$('.path-fix'); counts = $$('[data-count]'); rows = $$('.path-ticks'); near = $('.lane-near'); line = $('.lane-follow');};
 function tell({redraw = true} = {}) {
  run++;
  kind = business.value;
  heading.textContent = say(story.title, kind);
  volumeLabel.textContent = story.volume;
  contact.href = '/contact?interest=' + encodeURIComponent(story.service);
  service.href = story.href;
  stages.innerHTML = stageList(story, kind);
  if (redraw) svg.innerHTML = lanes(story);
  collect();
  applyFixes();
 }
 function choose(key) {
  story = stories[key]; tour = tourOf(story); gaps = gapsOf(story); turn = 0; selected = 0;
  fixed.fill(false);
  section.classList.remove('is-following', 'is-stopped');
  title.textContent = story.tab + '.'; text.textContent = 'Someone is on their way through.'; fixThis.hidden = true;
  tell();
  // The new lines draw in from the left, then the first person goes through.
  if (motion.stopped()) {follow(tour[turn++]); return;}
  section.classList.add('is-waiting', 'is-switching');
  void svg.getBoundingClientRect();
  section.classList.remove('is-switching');
  requestAnimationFrame(() => section.classList.remove('is-waiting'));
  const chosen = story;
  setTimeout(() => {if (story === chosen && !selected) follow(tour[turn++]);}, drawn() ? 900 : 200);
 }
 picks.forEach(pick => pick.addEventListener('change', () => choose(pick.value)));
 business.addEventListener('change', () => {const n = selected; tell({redraw: false}); if (n) follow(n, {from: 1});});

 // A browser may restore the choices after a reload, and an article can link straight to one story.
 const linked = picks.find(pick => '#' + pick.id === location.hash);
 if (linked) {linked.checked = true; story = stories[linked.value]; tour = tourOf(story); gaps = gapsOf(story);}
 fixed.fill(connected.checked);
 fill(picker);
 tell();
 section.classList.add('is-ready');

 new IntersectionObserver(entries => section.classList.toggle('is-near', entries.at(-1).isIntersecting)).observe(section);

 // First view: the lines draw in and one enquiry goes through on its own. Skipped when motion is stopped, when the
 // section is already behind the reader, or once the visitor has chosen something.
 if (motion.stopped() || section.getBoundingClientRect().top < 0) return;
 section.classList.add('is-waiting');
 const entrance = new IntersectionObserver(entries => {
  if (!entries.some(entry => entry.isIntersecting)) return;
  entrance.disconnect();
  section.classList.remove('is-waiting');
  setTimeout(() => {if (!selected && !motion.stopped()) follow(tour[turn++]);}, drawn() ? 1500 : 500);
 }, {rootMargin: '0px 0px -30% 0px'});
 entrance.observe(body);
}

