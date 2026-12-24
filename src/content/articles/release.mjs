// The planned deployment day of the release being prepared, in Singapore time. This is the only place it is written:
// the Week 2 articles take their published and updated dates from it.
//
// To move the release, change this date and run npm run build:production, npm test, npm run check:production and
// the packaging script. Upload the build on this day, never earlier: a static site has no scheduler, so an early
// upload would show the articles at once with a date still to come.
export const RELEASE_DATE = '2026-12-29';
