// What the home page compares MailAsGo with: a newsletter of 5,000 subscribers sending one email a week, about 21,700
// emails a month, at the smallest pack's rate (the dearest per email), against each platform's price at 5,000 subscribers.
// Last checked December 2026, on third-party pricing pages. Check each platform's own page when changing one.
const SUBSCRIBERS = 5000;
const EMAILS_A_MONTH = Math.round((SUBSCRIBERS * 52) / 12);

const PLATFORMS = [
	{ name: "beehiiv", plan: "Lite", dollars: 109, logo: "/logos/beehiiv.jpg" },
	{ name: "Mailchimp", plan: "Standard", dollars: 100, logo: "/logos/mailchimp.png" },
	{ name: "Ghost", plan: "Publisher, billed yearly", dollars: 63, logo: "/logos/ghost.png" },
];

// centsPer1000: what 1,000 emails cost on MailAsGo.
export function getOwnMonthlyDollars(centsPer1000) {
	return Math.round((centsPer1000 * EMAILS_A_MONTH) / 100000);
}

export function getComparisons(centsPer1000) {
	const ourCents = Math.round((centsPer1000 * EMAILS_A_MONTH) / 1000);
	return PLATFORMS.map((platform) => ({ ...platform, saving: Math.floor((1 - ourCents / (platform.dollars * 100)) * 100) }));
}
