import ArticleLegal from "@/components/ArticleLegal";
import Link from "@/components/LinkSite";
import { COMPANY, CONTACT_EMAIL } from "@/lib/legal";

export const metadata = {
	title: "Terms",
	description: "The terms for using MailAsGo: accounts, email credits and plans, sending rules and what happens when something goes wrong.",
	alternates: { canonical: "/terms" },
};

const EMAIL = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const SECTIONS = [
	[
		"account",
		"Your account",
		<p key="account">
			You must be 18 or over. Use an email address you control, and keep your sign-in codes and API keys to yourself. You&apos;re responsible for what happens in
			your account, including what your team, your API keys and the AI assistants you connect do.
		</p>,
	],
	[
		"credits",
		"Email credits",
		<ul key="credits">
			<li>You buy credits in packs, with one payment each. Nothing renews on its own.</li>
			<li>One email to one person uses one credit. Test, welcome, confirmation and automation emails count too.</li>
			<li>Credits never expire while your account exists. If you delete your account, its credits are gone.</li>
			<li>Credits aren&apos;t money. You can&apos;t resell them, swap them for cash or move them to another account.</li>
		</ul>,
	],
	[
		"plans",
		"Monthly plans",
		<ul key="plans">
			<li>A plan renews every month at its price until you cancel it.</li>
			<li>Its emails are used before your credits. The ones left at the end of the month don&apos;t carry over.</li>
			<li>You can cancel at any time. The plan then runs until the end of the month you paid for.</li>
		</ul>,
	],
	[
		"payments",
		"Payments and refunds",
		<>
			<p>
				Dodo Payments sells our credits and plans as the merchant of record. It takes the payment, adds any tax and sends your receipt, and its own terms apply to
				the payment too. Prices are in US dollars.
			</p>
			<p>
				<strong>Payments aren&apos;t refundable</strong>, for credits or plans, used or not, unless the law where you live says otherwise. If you were charged by
				mistake, write to {EMAIL} and we&apos;ll put it right.
			</p>
			<p>We can change prices for later purchases. If your plan&apos;s price changes, we email you at least 30 days before, so you can cancel first.</p>
		</>,
	],
	[
		"sending",
		"Sending rules",
		<>
			<p>You can only email people who agreed to get your newsletter. You must:</p>
			<ul>
				<li>be able to show how each person signed up</li>
				<li>confirm, each time you import a list, that everyone on it agreed to get your newsletter, and say how they signed up</li>
				<li>never use bought, rented, shared or scraped lists</li>
				<li>say honestly who you are, with a working postal address where the law asks for one</li>
				<li>keep the unsubscribe link, and never email people who left</li>
				<li>follow the email and privacy laws that apply to you and your readers, like CAN-SPAM and the GDPR</li>
			</ul>
			<p>You can&apos;t use MailAsGo for:</p>
			<ul>
				<li>scams, phishing, malware, or pretending to be someone else</li>
				<li>pornography, or anything that sexualizes or harms children</li>
				<li>threats, harassment, or content that promotes violence or hatred against people</li>
				<li>anything illegal, or content you don&apos;t have the right to send</li>
				<li>getting around our limits or checks, or attacking MailAsGo or its other users</li>
			</ul>
		</>,
	],
	[
		"checks",
		"Checks, pauses and blocks",
		<>
			<p>
				Bad sending by one account hurts delivery for everyone. So we check emails before and while they go out, automatically and sometimes by hand. We can hold or
				pause a send, send a first issue in steps, or stop emailing addresses that bounce or complain. A new account&apos;s first campaign waits until a person
				approves it.
			</p>
			<p>
				We can block an account that breaks these terms, gets too many bounces or spam complaints, or puts others at risk. We tell you when we do. If you think we got
				it wrong, write to {EMAIL} and a person will look again.
			</p>
			<p>The <Link href="/open">deliverability page</Link> shows our main limits.</p>
		</>,
	],
	[
		"ai",
		"AI assistants and the API",
		<p key="ai">
			An AI assistant you connect acts for you, so its emails and changes are yours. By default, its sends wait for your approval in the dashboard. A full API key
			can send without asking unless you change that setting. AI makes mistakes, so check what it wrote before you approve it.
		</p>,
	],
	[
		"your-content",
		"Your content and your list",
		<>
			<p>
				Your newsletters and your list stay yours. You let us store, process and send them only to run MailAsGo for you. You can export your contacts, and you can
				delete your account.
			</p>
			<p>
				For your subscribers&apos; data, you&apos;re the one in charge, and we handle it on your instructions. The <Link href="/privacy">Privacy page</Link> says
				how.
			</p>
		</>,
	],
	[
		"software",
		"Our software",
		<p key="software">
			MailAsGo is built on MailCheap, open-source software under the AGPL-3.0 license. Nothing here limits the rights that license gives you. The MailAsGo name and
			logo are ours.
		</p>,
	],
	[
		"ending",
		"Ending your account",
		<p key="ending">
			You can delete your account at any time, once any plan is canceled and your sends are stopped. You have 30 days to restore it. If we close MailAsGo, we&apos;ll
			email you at least 30 days before, so you can export your contacts.
		</p>,
	],
	[
		"warranty",
		"No guarantees",
		<p key="warranty">
			We work to keep MailAsGo running and your emails out of spam. But inbox providers decide where an email lands, so we can&apos;t promise that every email arrives
			or reaches the inbox. As far as the law allows, MailAsGo is provided &ldquo;as is&rdquo;, without warranties of any kind, including merchantability, fitness for
			a particular purpose and non-infringement.
		</p>,
	],
	[
		"liability",
		"Limits on liability",
		<>
			<p>
				As far as the law allows, we aren&apos;t liable for indirect or consequential losses, or for lost profits, sales, data or goodwill. Our total liability to
				you is limited to what you paid for MailAsGo in the 12 months before the claim, or $100 if that&apos;s more.
			</p>
			<p>Nothing here limits liability that the law doesn&apos;t let us limit.</p>
			<p>
				If someone makes a claim against us because of what you sent or how you got your list, you cover our reasonable costs and losses from that claim.
			</p>
		</>,
	],
	[
		"law",
		"Law and disputes",
		<p key="law">
			Write to {EMAIL} first: most problems can be solved that way. These terms follow the laws of {COMPANY.country}, and the courts of {COMPANY.state} handle disputes. If
			you&apos;re a consumer, you keep the protections and courts your own country&apos;s law gives you.
		</p>,
	],
	[
		"changes",
		"Changes and contact",
		<>
			<p>
				We can change these terms. We update the date at the top, and email account owners at least 30 days before a change that matters, unless the law needs it
				sooner. If you keep using MailAsGo after that, the new terms apply.
			</p>
			<p>
				{COMPANY.name}, {COMPANY.address}. Write to {EMAIL}.
			</p>
		</>,
	],
];

export default function TermsPage() {
	return (
		<ArticleLegal
			title="Terms"
			intro={
				<p>
					These are the terms between you and {COMPANY.name} (&ldquo;we&rdquo;), which runs MailAsGo. By using MailAsGo, you agree to them. If you use it for a
					company, you confirm you can agree for that company.
				</p>
			}
			sections={SECTIONS}
		/>
	);
}
