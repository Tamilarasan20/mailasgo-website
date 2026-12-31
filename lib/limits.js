// What every account gets. Buying a plan or credits changes none of it, only how many emails there are to send. The numbers
// are the app's own: MAX_NEWSLETTERS_PER_ACCOUNT, MAX_TEAM_MEMBERS, getLiveAutomationsLimit, MAX_ACTIVE_API_KEYS,
// MAX_WEBHOOKS, REQUESTS_PER_KEY, MAX_SEGMENTS, MAX_TOPICS, SIGNUP_FORM_LIMITS and MAX_IMPORT_ROWS. Change both together.
export const FACTS = [
	{ icon: "contacts", text: "Unlimited contacts" },
	{ icon: "newsletters", text: "3 newsletters" },
	{ icon: "automations", text: "5 live automations each" },
	{ icon: "team", text: "5 people on each team" },
	{ icon: "domain", text: "Your own domain" },
	{ icon: "api", text: "20 API keys, 10 webhooks" },
];

// The comparison's groups under the prices. A row: its name, then a value, or true for "included".
export const LIMIT_GROUPS = [
	{
		title: "Contacts",
		icon: "contacts",
		rows: [
			["Contacts", "Unlimited"],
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
			["Your own domain", true],
			["Scheduling", true],
			["Live automations", "5 per newsletter"],
			["Reports", true],
			["Website for your issues", true],
		],
	},
	{
		title: "Team and API",
		icon: "api",
		rows: [
			["Team", "5 people per newsletter"],
			["AI agents", true],
			["API keys", "20"],
			["API requests", "120 a minute per key"],
			["Webhooks", "10"],
		],
	},
];
