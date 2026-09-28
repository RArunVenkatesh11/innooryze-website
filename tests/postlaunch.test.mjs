// Post-launch regressions: text extraction, OS-independent icons and the stacked Contact order.
import test from 'node:test';
import assert from 'node:assert/strict';
import {home} from '../src/pages/home.mjs';
import {contactPage, agentsPage} from '../src/pages/inner.mjs';

const text = html => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

test('the homepage heading reads as two sentences', () => {
 const h1 = home().match(/<h1>.*?<\/h1>/)[0];
 assert.equal(text(h1), 'Built for growth. Made intelligent.');
});

test('interface icons are inline SVG, never emoji-prone glyphs', () => {
 const page = home() + agentsPage();
 // U+2733 (agent mark) and U+25B6 (play) render as colour emoji on iOS; U+2161 was the pause glyph.
 assert.doesNotMatch(page, /[✳▶Ⅱ]/);
 assert.match(home(), /class="motion-toggle"[^>]*data-icon="pause"/);
 assert.match(home(), /class="film-play" aria-label="Play film" hidden>/);
 assert.equal((agentsPage().match(/class="agent-symbol" aria-hidden="true"><svg/g) || []).length, 2);
});

test('Contact keeps one copy of its content, ordered intro, form, details', () => {
 const html = contactPage();
 const at = key => html.indexOf(key);
 assert.ok(at('class="contact-page-intro"') < at('id="contact-form"'), 'form follows the introduction');
 assert.ok(at('id="contact-form"') < at('class="contact-page-details"'), 'details follow the form');
 for (const once of ['<h1>', '<form ', 'class="contact-facts"', 'class="contact-scope"', '<address>']) assert.equal(html.split(once).length - 1, 1, once);
 assert.doesNotMatch(html, /autofocus/);
});
