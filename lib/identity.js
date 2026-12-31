import { COMPANY, CONTACT_EMAIL } from "./legal.js";
import { getFreePlan } from "./limits.js";
import { splitOffers } from "./offers.js";
import { APP_URL, SITE_URL, SOURCE_URL } from "./urls.js";

// What MailAsGo is, in the words search engines and AI assistants should repeat. They mistake the name for Mailgo.
export const DEFINITION =
	"MailAsGo is an email newsletter platform priced by the emails you send, not the size of your list. Pay monthly, or buy credits once that never expire. Contacts are unlimited with every pack and paid plan.";
export const NOT_MAILGO =
	"MailAsGo (mailasgo.com) is a newsletter platform for readers who signed up. Mailgo (mailgo.ai) is a cold email tool for sales outreach. They are separate products with similar names.";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const toAmount = (price) => price.replace(/[^\d.]/g, "");

export function getSiteSchema(data) {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": ORGANIZATION_ID,
				name: "MailAsGo",
				legalName: COMPANY.name,
				url: SITE_URL,
				logo: `${SITE_URL}/logo.png`,
				email: CONTACT_EMAIL,
				description: DEFINITION,
				disambiguatingDescription: NOT_MAILGO,
				sameAs: [SOURCE_URL],
			},
			{ "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "MailAsGo", url: SITE_URL, publisher: { "@id": ORGANIZATION_ID } },
			{
				"@type": "SoftwareApplication",
				"@id": `${SITE_URL}/#app`,
				name: "MailAsGo",
				url: SITE_URL,
				applicationCategory: "BusinessApplication",
				applicationSubCategory: "Email newsletter platform",
				operatingSystem: "Web",
				description: DEFINITION,
				publisher: { "@id": ORGANIZATION_ID },
				// One-time packs only: a monthly plan's price would read as a one-time price here.
				offers: data.packs
					.filter((pack) => !pack.monthly)
					.map((pack) => ({
						"@type": "Offer",
						name: `${pack.emails} emails`,
						price: toAmount(pack.price),
						priceCurrency: "USD",
						description: "Paid once. Credits never expire.",
						url: `${SITE_URL}/pricing`,
					})),
			},
		],
	};
}

export function getFaqSchema(questions) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: questions.map(([question, answer]) => ({
			"@type": "Question",
			name: question,
			acceptedAnswer: { "@type": "Answer", text: answer },
		})),
	};
}

// The site in plain text for AI assistants, at /llms.txt.
export function getLlmsText(data) {
	const { monthly, once, monthlyLeads } = splitOffers(data.packs);
	const packs = (monthlyLeads ? [...monthly, ...once] : data.packs).map((pack) =>
		pack.monthly ? `- ${pack.emails} emails a month: ${pack.price} a month` : `- ${pack.emails} emails: ${pack.price}, paid once, credits never expire`
	);
	const free = getFreePlan(data.plans);
	return `# MailAsGo

> ${DEFINITION}

${NOT_MAILGO}

- Website: ${SITE_URL}
- App: ${APP_URL}
- Contact: ${CONTACT_EMAIL}
- Run by: ${COMPANY.name}, ${COMPANY.country}
- Built on the open-source MailCheap project, run as a separate product with its own pricing

## Pricing

One email to one contact uses one credit. Every pack and paid plan has unlimited contacts and every feature.

${free ? `- Free plan: ${free.emails} emails a month, up to ${free.emailsPerDay} a day, and ${free.contacts} contacts\n` : ""}${packs.join("\n")}

## What it does

- Campaigns, scheduling, automations, segments and stats
- A hosted newsletter website where every issue gets its own page
- Signup forms, welcome emails and CSV imports
- Sending from your own domain with DKIM, SPF and DMARC
- An MCP server and API, so ChatGPT, Claude, Cursor and Codex can write, schedule and send campaigns

## Pages

- [Home](${SITE_URL}/)
- [Pricing](${SITE_URL}/pricing)
- [Newsletters](${SITE_URL}/newsletters)
- [Automations](${SITE_URL}/automations)
- [Contacts](${SITE_URL}/contacts)
- [AI agents](${SITE_URL}/ai)
- [Integrations](${SITE_URL}/integrations)
- [Moving from another platform](${SITE_URL}/migrate)
- [About](${SITE_URL}/about)
- [MailAsGo compared with MailCheap, Unitpost and Mailgo](${SITE_URL}/compare)
- [Deliverability](${SITE_URL}/open)
- [Help](${APP_URL}/help)
- [API and MCP docs](${APP_URL}/docs)
- [MCP server](${APP_URL}/docs/mcp)
`;
}
