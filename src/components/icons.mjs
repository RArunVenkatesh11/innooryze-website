// Shared inline icons. Drawn as SVG rather than Unicode so iOS never substitutes a colour emoji glyph
// (U+2197 renders as a boxed emoji in Safari). Size follows the container font-size through .cta-arrow.
// Film controls and the agent mark. All inherit currentColor and are hidden from assistive technology; the
// buttons that contain them carry the accessible names.
export const pauseIcon = () => '<svg class="icon-pause" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><rect x="3.5" y="2.5" width="3" height="11" rx=".8"/><rect x="9.5" y="2.5" width="3" height="11" rx=".8"/></svg>';
export const playIcon = () => '<svg class="icon-play" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M5 2.9v10.2c0 .6.7 1 1.2.7l7.8-5.1c.5-.3.5-1 0-1.3L6.2 2.2C5.7 1.9 5 2.3 5 2.9Z"/></svg>';
export const dashIcon = () => '<svg class="icon-dash" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M3.5 8h9"/></svg>';
export const soundBarsIcon = () => '<svg viewBox="0 0 15 13" fill="currentColor" aria-hidden="true" focusable="false"><rect x="1" y="1" width="2.2" height="11" rx="1.1"/><rect x="6.4" y="1" width="2.2" height="11" rx="1.1"/><rect x="11.8" y="1" width="2.2" height="11" rx="1.1"/></svg>';
// Geometric intelligence mark for the agent console (replaces U+2733, which iOS draws as a green emoji tile).
export const agentMark = () => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/></svg>';
export const arrowUpRight = () => '<svg class="cta-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4.4 11.6 11.6 4.4"/><path d="M5.9 4.4h5.7v5.7"/></svg>';
