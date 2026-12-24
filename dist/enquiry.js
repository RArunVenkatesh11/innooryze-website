// Homepage path: pick a problem, set your own volume, and fix the leaks. If the visitor only looks, the section fixes the
// leaks itself, one at a time, once they wait or scroll on. Their first tap, click, key press or drag hands it over for
// good; only "Play it again" plays it back. A swipe that scrolls the page is not an interaction, and the page always
// scrolls normally. Reduced motion and the pause control stop every movement; the buttons still work and change at once.
import {motion} from './motion.js';
import {stories, lines, widthOf, HEIGHT, columns, sourceLine, volumeAt, lostOf, number} from './enquiry-model.js';

const POINTS = 120, IDLE = 5000;
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;

// Points at equal distances along a run of curves, so lights travel at one speed.
function evenly(curves) {
 const raw = [], length = [0], out = new Float32Array(POINTS * 2);
 for (const [a, b, c, d] of curves) for (let i = 0; i <= 40; i++) {
  const t = i / 40, u = 1 - t;
  raw.push([0, 1].map(axis => u ** 3 * a[axis] + 3 * u * u * t * b[axis] + 3 * u * t * t * c[axis] + t ** 3 * d[axis]));
 }
 for (let i = 1; i < raw.length; i++) length.push(length[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
 for (let i = 0, j = 1; i < POINTS; i++) {
  const at = length.at(-1) * i / (POINTS - 1);
  while (j < length.length - 1 && length[j] < at) j++;
  const t = (at - length[j - 1]) / (length[j] - length[j - 1] || 1);
  out[i * 2] = mix(raw[j - 1][0], raw[j][0], t); out[i * 2 + 1] = mix(raw[j - 1][1], raw[j][1], t);
 }
 return out;
}

export function initEnquiryPath() {
 const section = document.getElementById('enquiry-path'), canvas = section?.querySelector('canvas'), ctx = canvas?.getContext('2d');
 if (!ctx) return;
 const $ = selector => section.querySelector(selector);
 const stage = $('.path-stage'), cols = $('.path-columns'), tag = $('.path-tag'), go = $('.path-go'), slider = $('#path-volume');
 const headline = $('[data-headline]'), service = $('[data-service]'), contact = $('[data-contact]'), status = $('[data-status]');
 const picks = [...section.querySelectorAll('[name="path-story"]')], phone = matchMedia('(max-width:760px)');
 // A browser may restore the choices after a reload, and an article can link straight to one problem.
 const linked = picks.find(pick => '#' + pick.id === location.hash);
 if (linked) linked.checked = true;
 let story = stories[picks.find(pick => pick.checked).value], fixed = [], amount = [], drawn = [], W = 0, H = 0;

 // ---- What the section says
 const allFixed = () => fixed.every(Boolean);
 function write() {
  const volume = volumeAt(story, slider.value), lost = lostOf(story, volume), done = allFixed(), some = fixed.includes(true);
  section.classList.toggle('is-fixed', done);
  $('[data-lost]').textContent = number(lost);
  headline.textContent = done ? story.mended : `of ${number(volume)} ${story.headline}`;
  $('[data-volume-label]').textContent = story.volume;
  $('[data-volume]').textContent = number(volume);
  slider.style.setProperty('--fill', slider.value + '%');
  slider.setAttribute('aria-valuetext', number(volume));
  go.textContent = done ? 'Play it again' : some ? 'Fix the rest' : 'Fix the leaks';
  $('[data-start]').textContent = number(volume);
  $('[data-end]').textContent = number(volume - lost) + (some ? '+' : '');
  story.leaks.forEach((leak, i) => {
   const button = cols.querySelector(`[data-leak="${i}"]`);
   if (button.getAttribute('aria-pressed') === String(fixed[i])) return;
   button.setAttribute('aria-pressed', fixed[i]);
   button.classList.toggle('is-mended', fixed[i]);
   button.innerHTML = fixed[i] ? `<strong><i class="path-tick"></i></strong><span>${leak.fix}</span>` : `<strong>${leak.figure}</strong><span>${leak.label}</span>`;
  });
  $('[data-source]').innerHTML = some ? 'The climb back is an illustration, not a promised result. A few still slip through.' : sourceLine(story);
 }
 function tell(key) {
  story = stories[key];
  fixed = story.leaks.map(() => false); amount = story.leaks.map(() => 0);
  cols.innerHTML = columns(story, 0);
  service.href = story.href; service.textContent = story.service;
  contact.href = '/contact?interest=' + encodeURIComponent(story.service);
  ripples = []; tour = 0; focus = -1;
  letGo(); write(); measure(); wake();
 }

 // ---- Who is in charge. The section plays only until the visitor takes over.
 let taken = motion.stopped(), met = false, seen = false, idle = 0, timer = 0, gap = 0, playing = false, held = false;
 function takeOver() {taken = true; playing = false; clearTimeout(timer); clearTimeout(idle); section.classList.remove('is-calling');}
 function setLeak(index, on) {fixed[index] = on; letGo(); write(); wake();}
 // Fixes the next leak, then waits. Holds while the section is off screen or a finger is down.
 function next() {
  clearTimeout(timer);
  if (!playing || held || !seen) return;
  const index = fixed.indexOf(false);
  if (index < 0) {playing = false; return;}
  setLeak(index, true); turn = 0; tour = 0;
  timer = setTimeout(next, gap);
 }
 function play(pause, delay = 0) {gap = pause; playing = true; clearTimeout(timer); if (delay) timer = setTimeout(next, delay); else next();}
 function playAlone() {
  if (taken || playing) return;
  clearTimeout(idle); section.classList.remove('is-calling');
  if (held) {rest(); return;}
  play(1500);
 }
 const rest = () => {clearTimeout(idle); idle = setTimeout(playAlone, IDLE);};
 function hold(on) {held = on; if (on) clearTimeout(timer); else if (playing) timer = setTimeout(next, 500);}
 go.addEventListener('click', () => {
  const again = allFixed();
  takeOver();
  status.textContent = again ? 'The leaks are back.' : story.mended;
  if (motion.stopped()) {fixed.fill(!again); letGo(); write(); wake(); return;}
  if (again) {fixed.fill(false); letGo(); write(); wake(); play(1100, 1700);} else play(650);
 });
 cols.addEventListener('click', event => {
  const leak = event.target.closest('.path-leak');
  if (!leak) return;
  takeOver(); setLeak(Number(leak.dataset.leak), !fixed[leak.dataset.leak]);
 });
 picks.forEach(pick => pick.addEventListener('change', () => {takeOver(); tell(pick.value); if (!motion.stopped()) section.classList.add('is-calling');}));
 slider.addEventListener('input', () => {if (!taken) takeOver(); write(); wake();});
 // A mouse press, pen or key takes over at once. A finger takes over when it lifts without having scrolled the page. These
 // listen on the way down, so the control that was pressed acts after the hand-over.
 section.addEventListener('pointerdown', event => {if (event.pointerType === 'mouse') takeOver(); else hold(true);}, true);
 section.addEventListener('pointerup', event => {hold(false); if (event.pointerType !== 'mouse') takeOver();}, true);
 section.addEventListener('pointercancel', () => hold(false), true);
 section.addEventListener('click', takeOver, true);
 section.addEventListener('keydown', takeOver, true);
 // Keyboard and screen reader users arrive by focus, so nothing changes under them.
 section.addEventListener('focusin', event => {if (event.target.matches(':focus-visible')) takeOver();});

 // ---- The drawing: the lines of enquiry-model.js, fitted to the stage. Phones set the same lines from edge to edge, on a
 // rise from lower left to upper right, above the list of leaks.
 function measure() {
  const box = stage.getBoundingClientRect(), density = Math.min(2, devicePixelRatio || 1), first = cols.querySelector('.path-leak').getBoundingClientRect();
  if (!box.width) return;
  W = box.width; H = box.height;
  if (canvas.width !== Math.round(W * density) || canvas.height !== Math.round(H * density)) {canvas.width = Math.round(W * density); canvas.height = Math.round(H * density);}
  ctx.setTransform(density, 0, 0, density, 0, 0);
  const foot = phone.matches ? H - (first.top - box.top) : 0;
  stage.style.setProperty('--rows', foot + 'px');
  const texts = phone.matches ? 0 : Math.max(...[...cols.querySelectorAll('span')].map(span => span.getBoundingClientRect().bottom)) - box.top + 6;
  const top = phone.matches ? 0 : Math.max(88, Math.min(texts, H * .5)), lift = phone.matches ? Math.max(32, Math.min(62, (H - foot) * .3)) : 0, room = H - foot - top - lift - (phone.matches ? 6 : 0), wide = widthOf(story);
  const at = ([x, y]) => [x / wide * W, top + y / HEIGHT * room + lift * (1 - x / wide)], place = curves => evenly(curves.map(curve => curve.map(at)));
  drawn = lines(story).map((line, index) => {
   const lost = place(line.lost), old = drawn[index];
   return {...line, index, lost, mended: line.leak < 0 ? lost : place(line.mended), point: line.point && at(line.point), light: old?.light ?? index * .377 % 1, follow: old?.follow ?? 0, sway: 0, speed: 0, middle: POINTS / 2};
  });
 }
 const isLost = line => line.leak >= 0 && (!fixed[line.leak] || line.stays);
 const mendedBy = line => line.leak < 0 || line.stays ? 0 : ease(amount[line.leak]);
 function shape(line, mended) {
  const {lost} = line, points = new Float32Array(POINTS * 2);
  for (let i = 0; i < points.length; i++) points[i] = mended ? mix(lost[i], line.mended[i], mended) : lost[i];
  if (line.sway) for (let i = 0; i < POINTS; i++) points[i * 2 + 1] += line.sway * Math.exp(-(((i - line.middle) / 7) ** 2)) * Math.sin(Math.PI * i / (POINTS - 1));
  return points;
 }
 function trace(points, until = POINTS - 1) {ctx.beginPath(); ctx.moveTo(points[0], points[1]); for (let i = 1; i <= until; i++) ctx.lineTo(points[i * 2], points[i * 2 + 1]);}
 function spot(points, t) {
  const at = t * (POINTS - 1), i = Math.min(POINTS - 2, Math.floor(at)), rest = at - i;
  return [mix(points[i * 2], points[i * 2 + 2], rest), mix(points[i * 2 + 1], points[i * 2 + 3], rest)];
 }
 const disc = (x, y, radius) => {ctx.beginPath(); ctx.arc(x, y, radius, 0, 7);};

 const RED = '#ff7484', CYAN = '#00d4df';
 let ripples = [], hot = -1, focus = -1, tour = 0, turn = 0, frame = 0, last = 0;
 // With nobody pointing at a line, one person at a time is followed to where they end up.
 const guide = () => [36, 4, 27, 18, 33, 9, 22, 14][turn % 8];
 function paint(step, still) {
  const small = phone.matches, ring = small ? 3 : 4.2, share = .1 + .6 * slider.value / 100, dim = line => focus >= 0 && line.leak !== focus ? .28 : 1;
  ctx.clearRect(0, 0, W, H); ctx.lineCap = 'round';
  for (const line of drawn) {
   if (line.sway || line.speed) {
    line.speed += (-line.sway * 900 - line.speed * 7) * step; line.sway += line.speed * step;
    if (still || Math.abs(line.sway) < .05 && Math.abs(line.speed) < 2) line.sway = line.speed = 0;
   }
   const mended = line.now = mendedBy(line);
   trace(line.points = shape(line, mended));
   ctx.lineWidth = (small ? 1.15 : 1.5) * (focus >= 0 && line.leak === focus ? 1.3 : 1);
   if (line.leak >= 0 && mended < 1) {ctx.strokeStyle = RED; ctx.globalAlpha = (1 - mended) * .9 * dim(line) * (line.stays && fixed[line.leak] ? .6 : 1); ctx.stroke();}
   if (line.leak < 0 || mended) {ctx.strokeStyle = mended ? CYAN : '#00a9b5'; ctx.globalAlpha = (mended || 1) * dim(line); ctx.stroke();}
  }
  for (const line of drawn) if (line.leak >= 0) {
   if (line.now < 1) {
    ctx.globalAlpha = (1 - line.now) * dim(line); disc(...spot(line.points, 1), ring);
    ctx.fillStyle = line.leak === focus ? RED : '#0b181e'; ctx.fill(); ctx.strokeStyle = RED; ctx.lineWidth = small ? 1.4 : 2; ctx.stroke();
   }
   if (line.now > .8) {ctx.globalAlpha = (line.now - .8) * 5 * dim(line); ctx.fillStyle = '#ffd27a'; disc(...line.point, small ? 1.7 : 3.2); ctx.fill();}
  }
  if (!still) {
   for (const line of drawn) {
    if (line.index * 7 % drawn.length / drawn.length > share) continue;
    const before = line.light, t = line.light = (before + step / (line.leak < 0 ? 9 : 7)) % 1;
    ctx.globalAlpha = focus >= 0 && line.leak !== focus ? .35 : 1; ctx.strokeStyle = isLost(line) ? '#ffe0e4' : '#c9fbff'; ctx.lineWidth = small ? 2 : 2.5;
    ctx.beginPath(); ctx.moveTo(...spot(line.points, Math.max(0, t - .016))); ctx.lineTo(...spot(line.points, t)); ctx.stroke();
    if (t < before && isLost(line)) ripples.push({at: spot(line.points, 1), age: 0});
   }
   ripples = ripples.filter(ripple => (ripple.age += step * 1.5) < 1);
   for (const {at, age} of ripples) {ctx.globalAlpha = (1 - age) * .8; ctx.strokeStyle = RED; ctx.lineWidth = 1.5; disc(...at, 4 + age * (small ? 10 : 15)); ctx.stroke();}
   if (hot < 0 && (tour += step / 5) >= 1) {tour = 0; turn++; drawn[guide()].follow = 0;}
  }
  const line = drawn[hot < 0 ? guide() : hot], points = line.points;
  line.follow = still ? 1 : Math.min(1, line.follow + step * (hot < 0 ? .5 : 1.1));
  const end = 1 - (1 - line.follow) ** 2, at = spot(points, end), lost = isLost(line), stopped = lost && line.follow >= 1, size = small ? .75 : 1;
  ctx.globalAlpha = hot < 0 && !still ? Math.min(1, (1 - tour) * 6) : 1;
  trace(points, end * (POINTS - 1)); ctx.lineTo(...at); ctx.strokeStyle = lost ? '#ffb3bc' : '#fff'; ctx.lineWidth = small ? 2.4 : 3.2; ctx.stroke();
  const tone = stopped ? '255,116,132' : '0,212,223', glow = ctx.createRadialGradient(...at, 4 * size, ...at, 26 * size);
  glow.addColorStop(0, `rgba(${tone},.75)`); glow.addColorStop(1, `rgba(${tone},0)`);
  ctx.fillStyle = glow; disc(...at, 26 * size); ctx.fill(); ctx.fillStyle = stopped ? RED : '#fff'; disc(...at, 7 * size); ctx.fill();
  ctx.globalAlpha = 1;
 }
 function loop(now) {
  frame = 0;
  if (!seen || !drawn.length) return;
  const step = Math.min(.033, (now - last) / 1000 || 0), still = motion.stopped();
  last = now;
  amount = amount.map((value, i) => still ? Number(fixed[i]) : fixed[i] ? Math.min(1, value + step / 1.3) : Math.max(0, value - step / .9));
  paint(step, still);
  if (!still) wake();
 }
 function wake() {if (!frame) frame = requestAnimationFrame(loop);}

 // ---- Pointing at the lines: they give a little, like strings, and the nearest one says what happened.
 let px = 0, py = 0, fade = 0, down = null;
 function letGo() {hot = -1; tag.classList.remove('is-on');}
 function nearest() {
  let best = -1, limit = phone.matches ? 140 : 110;
  for (const line of drawn) for (let i = 0, p = line.points; p && i < POINTS - 1; i++) {
   const ax = p[i * 2], ay = p[i * 2 + 1], dx = p[i * 2 + 2] - ax, dy = p[i * 2 + 3] - ay;
   const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1))), distance = (ax + t * dx - px) ** 2 + (ay + t * dy - py) ** 2;
   if (distance < limit) {limit = distance; best = line.index; line.middle = i + t;}
  }
  return best;
 }
 function point(event) {
  const box = stage.getBoundingClientRect(), before = py;
  px = event.clientX - box.left; py = event.clientY - box.top;
  const index = nearest(), push = Math.max(-10, Math.min(10, py - before));
  if (index >= 0 && !motion.stopped()) for (const line of drawn) {
   const distance = Math.abs(line.index - index);
   if (distance < 4 && Math.abs(line.sway) < 5) {line.middle = drawn[index].middle; line.speed += push * (distance ? 9 / distance : 14);}
  }
  if (index < 0) letGo();
  else {
   const line = drawn[index];
   if (index !== hot) {hot = index; line.follow = 0;}
   tag.textContent = line.leak < 0 ? story.arrived : isLost(line) ? story.leaks[line.leak].says : story.rescued;
   tag.classList.add('is-on');
   tag.style.transform = `translate(${Math.max(4, Math.min(W - tag.offsetWidth - 4, px - tag.offsetWidth / 2))}px,${py > 64 ? py - 54 : py + 26}px)`;
  }
  wake();
 }
 const setFocus = event => {const leak = event.target.closest?.('.path-leak'); focus = leak ? Number(leak.dataset.leak) : -1; wake();};
 const leave = () => {letGo(); focus = -1; wake();};
 stage.addEventListener('pointerdown', event => {down = {x: event.clientX, y: event.clientY}; clearTimeout(fade); if (event.pointerType !== 'mouse') py = event.clientY - stage.getBoundingClientRect().top - 6;});
 stage.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse') {if (met && !taken && !playing) rest();}
  else if (!down || hot < 0 && Math.abs(event.clientX - down.x) < 8) return;
  else if (!taken) takeOver();
  point(event);
 });
 stage.addEventListener('pointerup', event => {down = null; if (event.pointerType === 'mouse') return; if (!event.target.closest('.path-leak')) point(event); fade = setTimeout(leave, 1800);});
 stage.addEventListener('pointercancel', () => {down = null; leave();});
 stage.addEventListener('pointerleave', event => {if (event.pointerType === 'mouse') leave();});
 cols.addEventListener('pointerover', event => {if (event.pointerType === 'mouse') setFocus(event);});
 cols.addEventListener('focusin', event => {if (event.target.matches(':focus-visible')) setFocus(event);});
 cols.addEventListener('focusout', () => {focus = -1; wake();});

 // ---- Start, and follow the page. "Met" means the visitor has seen the whole graph; scrolling on from there plays it.
 section.classList.add('is-ready');
 tell(picks.find(pick => pick.checked).value);
 new ResizeObserver(() => {measure(); wake();}).observe(stage);
 document.fonts?.ready.then(() => {measure(); wake();});
 document.addEventListener('motionchange', () => {if (motion.stopped()) takeOver(); write(); wake();});
 new IntersectionObserver(entries => {
  const {intersectionRect, boundingClientRect: box, rootBounds, isIntersecting} = entries.at(-1), room = Math.min(box.height, rootBounds?.height ?? innerHeight), share = room ? intersectionRect.height / room : 0;
  const back = isIntersecting && !seen;
  seen = isIntersecting;
  if (back) {wake(); if (playing) {clearTimeout(timer); timer = setTimeout(next, 700);}}
  if (taken || playing) return;
  if (share >= .9 && !met) {met = true; section.classList.add('is-calling'); rest();}
  else if (met && !seen) {met = false; clearTimeout(idle);}
  else if (met && share < .85) playAlone();
 }, {rootMargin: `-${Math.round(document.getElementById('header')?.offsetHeight || 0)}px 0px 0px`, threshold: Array.from({length: 21}, (_, i) => i / 20)}).observe(stage);
}
