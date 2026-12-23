// Ideas Hub bylines, keyed by an article's authorId. Names, job titles and LinkedIn profiles are exactly as supplied in
// the Phase 1 V3 handoff (content/authors.json). Never derive a profile URL from a name. Add an author here only when
// an article in this repository uses them; bylines for unreleased stories stay in the private catalogue.
//
// A byline is shown publicly only after that author has approved the article's final text and named attribution
// (the article's own authorApproved flag). The three original 2026-09-12 stories keep their organisational byline:
// names are never assigned to them retrospectively.
export const authors = {
 suganth: {name: 'Suganth', title: 'Senior Dev', linkedin: 'https://www.linkedin.com/in/suganth-devops/'},
 kavya: {name: 'Kavya R', title: 'Head of Marketing & Partnership', linkedin: 'https://www.linkedin.com/in/r-kavya-sri-780863b1/'},
 karpagavalli: {name: 'Karpagavalli', title: 'Director', linkedin: 'https://www.linkedin.com/in/karpagavalli-r-90a44939a/'},
 balaji: {name: 'Balaji', title: 'MarTech Dev', linkedin: 'https://www.linkedin.com/in/sribalajic/'}
};

const PROFILE = /^https:\/\/www\.linkedin\.com\/in\/[a-zA-Z0-9-]+\/$/;
export const validAuthor = p => Boolean(p && p.name && p.title && PROFILE.test(p.linkedin));
// Schema.org Person for Article.author: only facts the visible byline shows.
export const authorSchema = p => ({'@type': 'Person', name: p.name, jobTitle: p.title, url: p.linkedin});
