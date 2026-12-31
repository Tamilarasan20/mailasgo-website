import { splitOffers } from "./offers.js";

const REQUIRED = ["fromPrice", "fromEmails", "bestRate", "dearestRateCents", "limits", "firstSend", "gmailFirstDay", "publishFrom"];

// The app's answer, checked, with its checkout links made into addresses on the app. Throws on anything else, so a page
// never shows a missing price. monthlyFrom: the smallest plan once monthly plans lead, null until then.
export function readSiteData(data, appUrl) {
	const missing = REQUIRED.filter((key) => data?.[key] === undefined || data[key] === null);
	if (missing.length > 0 || !Array.isArray(data.packs) || data.packs.length === 0) {
		throw new Error(`the app's site data is incomplete: ${missing.join(", ") || "packs"}`);
	}
	const toApp = (href) => new URL(href, `${appUrl}/`).href;
	const packs = data.packs.map((pack) => ({
		...pack,
		href: toApp(pack.href),
		...(pack.periods && {
			periods: Object.fromEntries(Object.entries(pack.periods).map(([interval, period]) => [interval, period && { ...period, href: toApp(period.href) }])),
		}),
	}));
	const { monthly, monthlyLeads } = splitOffers(packs);
	return { ...data, packs, monthlyFrom: monthlyLeads ? monthly[0] : null, stats: data.stats ?? null };
}
