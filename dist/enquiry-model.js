// The worked example behind the homepage enquiry path, free of the page so it can be tested. Forty enquiries: 1 to 29 are
// answered, 30 to 32 never get a useful reply, 33 to 36 never get an owner, 37 to 40 never reach the CRM. The people and
// requests are invented for the example; the counts belong to the Ideas Hub article "The form said thank you".
export const missedAt = (volume, missed, received) => Math.round(volume * missed / received);

// Stage counts once some steps are connected: an enquiry caught at a step stays in every later stage.
export const countsWith = (received, gaps, fixed) => gaps.reduce((counts, gap, i) => [...counts, counts[i] - (fixed[i] ? 0 : gap)], [received]);

export const steps = [
 {title: 'Never reached the CRM.', caught: 'The failed delivery was kept and retried, so it still arrived once.', reasons: ['The CRM rejected the country field. The website still said thank you.', 'The connection timed out and nobody was told.', 'A required field was empty, so no record was created.', 'The attachment was too large and the whole request was dropped.']},
 {title: 'Nobody’s name on it.', caught: 'It matched no rule, so it went to the person who covers those.', reasons: ['No rule matched the product.', 'The territory was blank.', 'The rule pointed to someone who had left.', 'It sat in a shared queue that each team thought the other was watching.']},
 {title: 'No useful reply.', caught: 'The reply was late, so it was flagged and a person picked it up.', reasons: ['The owner was on leave.', 'It was missed in a handover.', 'The automatic receipt was counted as the reply.']}
];
const asks = ['A buyer needed a replacement part.', 'A buyer wanted a quote.', 'A buyer sent a drawing to check.', 'A buyer asked for a site visit.', 'A buyer asked about delivery dates.', 'A buyer wanted to compare two options.', 'A returning buyer had a new request.'];
export function storyOf(n) {
 const step = n > 36 ? 1 : n > 32 ? 2 : n > 29 ? 3 : 0, asked = asks[(n * 3) % asks.length];
 if (!step) return {step, asked};
 const {title, caught, reasons} = steps[step - 1];
 return {step, asked, lostTitle: title, lostText: reasons[n - [0, 37, 33, 30][step]], caughtText: caught};
}
