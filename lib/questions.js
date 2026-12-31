import { NOT_MAILGO } from "./identity.js";
import { splitOffers } from "./offers.js";

// Questions and answers, used on more than one page. Each page shows the ones it lists, and gives search engines the same.
export const getQuestions = (data) => ({
	spam: [
		"How do you keep my emails out of spam?",
		"Every email is signed with DKIM, SPF and DMARC and carries a one-click unsubscribe. A first send to new contacts goes out in steps and stops if bounces climb, and readers who stopped opening are cleaned out of your list. New newsletters start with double opt-in on, so people join only after they confirm by email. We also approve every new account's first campaign by hand.",
	],
	perEmail: [
		"Why do you charge per email and not per subscriber?",
		"Because sending is what costs money. Charging by list size makes you pay every month for readers who rarely open. With MailAsGo a big list costs no more to keep than a small one.",
	],
	expire: ["Do my credits expire?", "No. Credits you buy stay on your account until you use them, whether that takes a week or two years."],
	oneEmail: ["What counts as one email?", "One email delivered to one subscriber. A campaign to 5,000 subscribers is 5,000 emails, and each uses one email of your plan or one credit. Test emails to yourself count too."],
	limit: ["Is there a limit on contacts?", "No. Contacts are unlimited. You can have as many subscribers as you like on any pack or plan. You only pay for the emails you send."],
	agent: [
		"How does it work with my AI agent?",
		"MailAsGo has an MCP server and a full API. ChatGPT and Claude connect with your MailAsGo sign-in; coding agents like Cursor and Codex use an API key. Your agent can write, schedule and send campaigns, manage contacts and read the stats.",
	],
	bringList: [
		"Can I bring my list from another platform?",
		"Yes. Export a CSV from beehiiv, Substack, Mailchimp or anywhere else and import it. Everyone on it must have agreed to get your newsletter: you confirm that and say how they signed up. Addresses that can't receive email are left out, and your first send goes out in steps.",
	],
	domain: ["Do I need my own domain?", "Yes, you send from your own domain. We show you each DNS record to add and check it for you."],
	runOut: ["What happens when I run out of emails?", "Nothing is lost. Your list, drafts and website stay as they are, and sending waits until your plan renews or you buy credits."],
	monthly: data.monthlyFrom
		? [
				"Should I pay monthly or once?",
				`Monthly costs less when you send regularly, from ${data.monthlyFrom.price} for ${data.monthlyFrom.emails} emails a month. Emails you don't use don't carry over. If you only send now and then, buy credits once: they never expire. You can have both, and your plan's emails are used first.`,
			]
		: [
		"What are the monthly plans for?",
		`If you send millions of emails a month, a plan costs less per email: ${splitOffers(data.packs)
			.monthly.map((pack) => `${pack.emails} emails for ${pack.price}`)
			.join(" or ")} a month. Unused plan emails reset each month, so packs suit most newsletters better.`,
	],
	trial: [
		"Is there a free trial?",
		data.monthlyFrom
			? `No. The smallest plan is ${data.monthlyFrom.price} a month, and you can cancel it at any time.`
			: `There's no trial, and no subscription to cancel either. The smallest pack is ${data.fromPrice} for ${data.fromEmails} emails, and its credits never expire.`,
	],
	mailgo: ["Is MailAsGo the same as Mailgo?", `No. ${NOT_MAILGO}`],
	who: ["Who is behind MailAsGo?", "MailAsGo is run by TK. Write to hello@mailasgo.com with any question and you'll get a reply from a person."],
});
