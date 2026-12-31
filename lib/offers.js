export const countEmails = (offer) => Number(String(offer.emails).replace(/\D/g, ""));

// The app's offers as the two ways to pay. Monthly leads once its smallest plan is as small as the smallest pack, which the
// app says by listing it (its lib/offer-groups.js does the same); until then the plans are only for large lists.
export function splitOffers(offers) {
	const monthly = offers.filter((offer) => offer.monthly);
	const once = offers.filter((offer) => !offer.monthly);
	const monthlyLeads = monthly.length > 0 && once.length > 0 && countEmails(monthly[0]) <= countEmails(once[0]);
	return { monthly, once, monthlyLeads };
}

// The smallest offer with at least this many emails, or null.
export const getOfferFor = (offers, emails) => offers.find((offer) => countEmails(offer) >= emails) ?? null;
