// Whether the analytics may run in this browser. Visitors from the EU, the EEA and the UK are asked first; elsewhere it
// runs until they say no. One cookie on mailasgo.com holds the answer for the website and the app, which both have this
// file: change them together.
const CHOICE_COOKIE = "ml_choice";
const CHOICE_SECONDS = 180 * 24 * 60 * 60;
const SITE_DOMAIN = "mailasgo.com";
// What the analytics leaves in the browser: its two cookies, and the goals waiting for the next page.
const ANALYTICS_COOKIES = ["ml_vid", "ml_sid", "ml_goals"];

// The browser's time zone says where a visitor is without sending anything. All of Europe is asked, and so is a browser
// that hides its zone (UTC). The set has the parts of the EU and the EEA outside Europe/.
const ASKED_PATTERN = /^(Europe\/|Etc\/|(UTC|GMT|WET|CET|MET|EET)$)/;
const ASKED_ZONES = new Set([
	"Africa/Ceuta",
	"America/Cayenne",
	"America/Guadeloupe",
	"America/Marigot",
	"America/Martinique",
	"Arctic/Longyearbyen",
	"Asia/Famagusta",
	"Asia/Nicosia",
	"Atlantic/Azores",
	"Atlantic/Canary",
	"Atlantic/Madeira",
	"Atlantic/Reykjavik",
	"Indian/Mayotte",
	"Indian/Reunion",
]);

// "on": the analytics runs. "off": it doesn't. "ask": it doesn't until the visitor answers.
export function readAnalyticsState(cookies, timeZone) {
	const choice = cookies.split("; ").find((entry) => entry.startsWith(`${CHOICE_COOKIE}=`));
	if (choice) return choice === `${CHOICE_COOKIE}=yes` ? "on" : "off";
	return !timeZone || ASKED_PATTERN.test(timeZone) || ASKED_ZONES.has(timeZone) ? "ask" : "on";
}

export function getChoiceCookie(isAllowed, hostname) {
	return `${CHOICE_COOKIE}=${isAllowed ? "yes" : "no"}; path=/; max-age=${CHOICE_SECONDS}; samesite=lax${getDomain(hostname)}`;
}

// Each is removed from this host and from the whole site, as either may have set it.
export function getRemovedCookies(hostname) {
	const domains = new Set(["", getDomain(hostname)]);
	return ANALYTICS_COOKIES.flatMap((name) => [...domains].map((domain) => `${name}=; path=/; max-age=0${domain}`));
}

function getDomain(hostname) {
	return hostname === SITE_DOMAIN || hostname.endsWith(`.${SITE_DOMAIN}`) ? `; domain=.${SITE_DOMAIN}` : "";
}
