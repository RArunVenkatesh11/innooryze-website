import {esc} from './layout.mjs';
import {stories, volumeAt, lostOf, number, columns, sourceLine} from '../../public/enquiry-model.js';

// Homepage path: four problems, one per approved capability, each from a published benchmark and drawn as forty lines on
// one screen. The figures, words and column markup come from public/enquiry-model.js, so the server and the browser agree.
// The first problem is complete in the HTML, and the list underneath states all four until public/enquiry.js takes over:
// it draws the lines and adds the picker, the volume slider and the fixing.
export const firstStory = 'visitors';

export function enquiryPath() {
 const story = stories[firstStory], volume = volumeAt(story, 50);
 return `<section class="enquiry-path" id="enquiry-path" aria-labelledby="enquiry-path-title"><h2 id="enquiry-path-title">What slips through in your business?</h2>
<fieldset class="path-stories"><legend class="sr-only">Pick a problem</legend>${Object.entries(stories).map(([key, s]) => `<div><input type="radio" name="path-story" id="path-story-${key}" value="${key}"${key === firstStory ? ' checked' : ''}><label for="path-story-${key}">${s.tab}</label></div>`).join('')}</fieldset>
<div class="path-say"><p class="path-headline"><strong data-lost>${number(lostOf(story, volume))}</strong><span data-headline>of ${number(volume)} ${story.headline}</span></p><label class="path-volume"><span><span data-volume-label>${story.volume}</span>: <b data-volume>${number(volume)}</b></span><input type="range" id="path-volume" min="0" max="100" value="50"></label><button type="button" class="path-go">Fix the leaks</button></div>
<div class="path-stage"><canvas aria-hidden="true"></canvas><div class="path-columns">${columns(story, volume)}</div><div class="path-tag" aria-hidden="true"></div></div>
<div class="path-foot"><p data-source>${sourceLine(story)}</p><p class="path-next"><span class="path-hint">Press a leak to fix just that one</span><a data-service href="${story.href}">${esc(story.service)}</a><a data-contact href="/contact?interest=${encodeURIComponent(story.service)}">Fix this with us</a></p></div>
<p class="sr-only" role="status" data-status></p>
<ul class="path-facts">${Object.values(stories).map(s => `<li><h3>${s.tab}</h3><p>${s.lost} in 100 ${s.headline}. ${s.leaks.map(leak => `${leak.figure} ${leak.label}`).join('; ')}. (<a href="${s.source.url}" target="_blank" rel="noopener noreferrer">${s.source.name}</a>, ${s.source.note.replace(/\.$/, '')}.)</p><p>What helps: ${s.leaks.map(leak => leak.fix).join('. ')}. <a href="${s.href}">${esc(s.service)}</a></p></li>`).join('')}</ul></section>`;
}
