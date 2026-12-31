import { formatNumber } from "./format.js";
import { countEmails } from "./offers.js";

// What each plan gets. The limits that differ by plan come from the app (data.plans, its lib/plan-tiers.js): credits and
// plans under growthFromEmails are Starter, bigger plans Growth. The other numbers are the app's own too:
// MAX_NEWSLETTERS_PER_ACCOUNT, getLiveAutomationsLimit, REQUESTS_PER_KEY, MAX_SEGMENTS, MAX_TOPICS, SIGNUP_FORM_LIMITS and
// MAX_IMPORT_ROWS. Change both together.

// What everyone gets while the app has its plan limits off, and sends no `plans`.
const SAME_FOR_ALL = { contacts: null, automationRuns: null, domains: null, seats: null, webhooks: 10, apiKeys: 20 };

const findTier = (plans, id) => plans?.tiers.find((tier) => tier.id === id) ?? SAME_FOR_ALL;

export const getTier = (plans, offer) => findTier(plans, offer.monthly && countEmails(offer) >= plans?.growthFromEmails ? "growth" : "starter");

const describeCount = (count) => (count === null ? "Unlimited" : formatNumber(count));
const describeTeam = ({ seats }) => (seats === null ? "5 people per newsletter" : `${seats} people, you included`);

// The least any pack or paid plan has, in six facts.
export function getFacts(plans) {
	const tier = findTier(plans, "starter");
	return [
		{ icon: "contacts", text: `${describeCount(tier.contacts)} contacts` },
		{ icon: "newsletters", text: "3 newsletters" },
		{ icon: "automations", text: "5 live automations each" },
		{ icon: "team", text: describeTeam(tier) },
		{ icon: "domain", text: tier.domains === null ? "Your own domain" : `${tier.domains} domains` },
		{ icon: "api", text: `${tier.apiKeys} API keys, ${tier.webhooks} webhooks` },
	];
}

// The Free plan every new account starts on, or null while the app has none.
export function getFreePlan(plans) {
	if (!plans) return null;
	const { contacts, seats, domains } = findTier(plans, "free");
	return {
		emails: formatNumber(plans.freeEmails),
		emailsPerDay: formatNumber(plans.freeEmailsPerDay),
		contacts: formatNumber(contacts),
		people: seats === 1 ? "just you" : `${seats} people`,
		domains,
	};
}

// The comparison's groups under the prices. A row: its name, then a value, true for "included", or how to read it from a
// plan's limits.
export const LIMIT_GROUPS = [
	{
		title: "Contacts",
		icon: "contacts",
		rows: [
			["Contacts", ({ contacts }) => describeCount(contacts)],
			["Contacts per import", "250,000"],
			["List check on import", true],
			["Signup forms", "20 per newsletter"],
			["Segments", "100 per newsletter"],
			["Topics", "20 per newsletter"],
		],
	},
	{
		title: "Sending",
		icon: "newsletters",
		rows: [
			["Newsletters", "3"],
			["Your own domains", ({ domains }) => describeCount(domains)],
			["Scheduling", true],
			["Live automations", "5 per newsletter"],
			["Automation runs a month", ({ automationRuns }) => describeCount(automationRuns)],
			["Reports", true],
			["Website for your issues", true],
		],
	},
	{
		title: "Team and API",
		icon: "api",
		rows: [
			["Team", describeTeam],
			["AI agents", true],
			["API keys", ({ apiKeys }) => String(apiKeys)],
			["API requests", "120 a minute per key"],
			["Webhooks", ({ webhooks }) => String(webhooks)],
		],
	},
];
