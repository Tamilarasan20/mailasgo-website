// Whether the analytics may run in this browser: yes, until its visitor says no. One cookie on mailasgo.com holds the
// answer for the website and the app, which both have this file: change them together.
const CHOICE_COOKIE = "ml_choice";
const CHOICE_SECONDS = 180 * 24 * 60 * 60;
const SITE_DOMAIN = "mailasgo.com";
// What the analytics leaves in the browser: its two cookies, and the goals waiting for the next page.
const ANALYTICS_COOKIES = ["ml_vid", "ml_sid", "ml_goals"];

export function isAnalyticsAllowed(cookies) {
	return !cookies.split("; ").includes(`${CHOICE_COOKIE}=no`);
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
