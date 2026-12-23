import {esc, link} from './layout.mjs';
import {businesses, stories, stageList, lanes, say} from '../../public/enquiry-model.js';

// Homepage path: four worked examples, one per approved capability, each drawn as one line per person. The visitor picks
// the problem and the kind of business. The stories, figures and markup come from public/enquiry-model.js, so the server
// and the browser draw the same thing. The first story and both of its views are in the HTML and switch with radio inputs
// and CSS. public/enquiry.js adds everything else: the other stories, the kinds of business, following one person,
// connecting each step on its own, the volume slider, and keeping off-screen motion paused.
export const firstStory = 'visitors';

export function enquiryPath() {
 const story = stories[firstStory], received = story.stages[0].count, missed = received - story.stages.at(-1).count;
 return `<section class="enquiry-path section-pad" id="enquiry-path" aria-labelledby="enquiry-path-title"><div class="path-head"><h2 id="enquiry-path-title">What slips through in your business?</h2><p>Pick a problem you recognise. Each line is one person. Connect the weak steps and watch them get through.</p></div>
<fieldset class="path-stories"><legend class="sr-only">Pick a problem</legend>${Object.entries(stories).map(([key, s]) => `<div><input type="radio" name="path-story" id="path-story-${key}" value="${key}"${key === firstStory ? ' checked' : ''}><label for="path-story-${key}"><strong>${s.tab}</strong><span>${esc(s.service)}</span></label></div>`).join('')}</fieldset>
<input class="path-choice" type="radio" name="path-view" id="path-today" checked><input class="path-choice" type="radio" name="path-view" id="path-connected"><div class="path-title"><h3 data-story-title aria-live="polite">${say(story.title)}</h3><div class="path-switch"><label for="path-today">How it often goes</label><label for="path-connected">Once it is connected</label></div><div class="path-business"><label for="path-business">Show it for</label><select id="path-business">${Object.entries(businesses).map(([key, b]) => `<option value="${key}">${b.label}</option>`).join('')}</select></div></div>
<div class="path-play"><div class="path-follow"><div class="follow-pick"><label for="path-enquiry">Follow person: <output id="path-enquiry-out" for="path-enquiry">1 of ${received}</output></label><input type="range" id="path-enquiry" min="1" max="${received}" step="1" value="1"></div><div class="follow-story" aria-live="polite"><p><strong data-follow-title>Pick a line, or send someone.</strong><span data-follow-text>Each line is one person. See how far they get.</span></p></div><div class="follow-actions"><button type="button" class="follow-fix" hidden>Connect this step</button><button type="button" class="follow-send">Send someone</button></div></div>
<div class="path-body"><ol class="path-stages">${stageList(story)}</ol><svg class="path-lanes" viewBox="0 0 1240 372" preserveAspectRatio="none" aria-hidden="true" focusable="false">${lanes(story)}</svg><span class="path-comet" aria-hidden="true"></span></div></div>
<div class="path-yours"><div class="path-slider"><label for="path-volume"><span data-volume-label>${story.volume}</span>: <output id="path-volume-out" for="path-volume">${received}</output></label><input type="range" id="path-volume" min="10" max="500" step="10" value="${received}"></div><p class="path-result" aria-live="polite"><strong id="path-missed">${missed}</strong><span data-result-text>${say(story.result)}</span></p><div class="path-actions">${link('/contact?interest=' + encodeURIComponent(story.service), 'Fix this with us', 'button button-cyan')}${link(story.href, 'How we fix it')}</div></div>
<p class="path-note">Worked examples with invented people, not client results or industry benchmarks. The enquiry figures come from <a href="/ideas-hub/website-to-crm-lead-capture">our Ideas Hub</a>. Your own numbers will differ.</p></section>`;
}
