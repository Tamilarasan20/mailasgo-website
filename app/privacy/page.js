import ArticleLegal from "@/components/ArticleLegal";
import Link from "@/components/LinkSite";
import { COMPANY, CONTACT_EMAIL, PROVIDERS } from "@/lib/legal";

export const metadata = {
	title: "Privacy",
	description: "What MailAsGo collects, why, who handles it and how to delete it, for newsletter owners and their subscribers.",
	alternates: { canonical: "/privacy" },
};

const EMAIL = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

// Says what the app does, from its code. A change there to what's stored, for how long or who gets it changes this page.
const SECTIONS = [
	[
		"who",
		"Who this covers",
		<>
			<p>
				<strong>If you have a MailAsGo account</strong> or visit this website, we decide how your data is used, and this page explains it.
			</p>
			<p>
				<strong>If you subscribe to a newsletter sent with MailAsGo</strong>, its owner decides how your data is used. We only handle it for them. Ask
				the owner first about your data, or write to us and we&apos;ll pass it on. MailAsGo News is our own newsletter, so for that one the owner is us.
			</p>
		</>,
	],
	[
		"account-data",
		"What we collect about account owners",
		<ul key="account-data">
			<li>
				<strong>Your account:</strong> your email address, and your name and photo if you add them or sign in with Google.
			</li>
			<li>
				<strong>Your sign-ins:</strong> when you signed in, with your IP address and browser.
			</li>
			<li>
				<strong>What you make:</strong> newsletters, drafts, images, settings, automations and API keys.
			</li>
			<li>
				<strong>Your purchases:</strong> what you bought, when and for how much. Dodo Payments takes your card details. We never see or store your full
				card number.
			</li>
			<li>
				<strong>How your emails do:</strong> deliveries, bounces, spam complaints and unsubscribes, which keep sending safe for everyone.
			</li>
			<li>
				<strong>What you write to us</strong> when you ask for help.
			</li>
			<li>
				<strong>How you use this website and the app:</strong> the pages you open, the main buttons you click, where you came from, your rough location, and
				your browser and device. Once you sign in, we link this to your name and email address, and to what you buy.
			</li>
		</ul>,
	],
	[
		"subscriber-data",
		"What we store about subscribers",
		<>
			<p>For the newsletter&apos;s owner, we store:</p>
			<ul>
				<li>the email address, and the name, tags and other details the owner adds or asks for</li>
				<li>when and how the person signed up, confirmed or unsubscribed, and sometimes their country</li>
				<li>which emails they got, and when they opened them or clicked a link</li>
				<li>for an imported list, how the owner says its people signed up, when it was imported and by whom</li>
			</ul>
			<p>
				Opens are counted with a small image in the email, and clicks with links that pass through MailAsGo. Blocking images in your email app stops most
				open tracking.
			</p>
			<p>We don&apos;t email a newsletter&apos;s subscribers for ourselves, and we don&apos;t sell or rent their addresses.</p>
		</>,
	],
	[
		"why",
		"Why we use it",
		<>
			<ul>
				<li>
					<strong>To run MailAsGo for you:</strong> sign you in, send your emails, show your reports and take payments. This is our contract with you.
				</li>
				<li>
					<strong>To keep it safe:</strong> stop spam, scams and abuse, and protect everyone&apos;s delivery. This is our legitimate interest.
				</li>
				<li>
					<strong>To make it better:</strong> see which pages help people and which visits lead to a purchase. In the EU, the EEA and the UK, we
						only do this if you say yes. Elsewhere, this is our legitimate interest.
				</li>
				<li>
					<strong>To follow the law:</strong> keep payment records and answer lawful requests.
				</li>
			</ul>
			<p>We don&apos;t sell your personal data or share it for advertising.</p>
		</>,
	],
	[
		"checks",
		"Automatic checks and AI",
		<>
			<p>
				Before an email goes out, OpenAI&apos;s models check its content for spam, scams and abuse. We may also look at
				who sends it: the newsletter, its website and the account behind it. These checks don&apos;t send OpenAI your list of subscriber addresses.
			</p>
			<p>A check can hold an email. A person can then review it, and you can always ask for one at {EMAIL}.</p>
			<p>
				If you connect an AI assistant like ChatGPT or Claude, it can read and change what you allow it to, subscribers included. What it does with that data
				is covered by that company&apos;s own privacy policy.
			</p>
		</>,
	],
	[
		"providers",
		"Who handles data for us",
		<>
			<p>These companies process data so MailAsGo can work:</p>
			<dl className="divide-y divide-border/70 rounded-2xl border border-border/70 bg-card">
				{PROVIDERS.map(([name, job]) => (
					<div key={name} className="grid gap-1 px-5 py-3.5 text-[15px] leading-normal sm:grid-cols-[11rem_1fr] sm:gap-4">
						<dt className="font-medium text-foreground">{name}</dt>
						<dd className="text-muted-foreground">{job}</dd>
					</div>
				))}
			</dl>
			<p>
				The dashboard also shows profile pictures from Gravatar and website icons from Google. For Gravatar, your browser sends a scrambled
				form of the email address.
			</p>
			<p>
				We also share data when the law requires it, or with a new owner if MailAsGo is sold. Newsletter owners can add their own analytics tools to their
				websites, and those tools follow the owner&apos;s privacy policy.
			</p>
		</>,
	],
	[
		"where",
		"Where data is kept",
		<p key="where">
			{COMPANY.name} is in {COMPANY.country}, and our providers work in the United States and other countries. When data leaves the EU, the UK or Switzerland, we rely on the
			safeguards their laws accept, like the EU&apos;s standard contractual clauses.
		</p>,
	],
	[
		"how-long",
		"How long we keep it",
		<>
			<ul>
				<li>
					<strong>Your account and everything in it:</strong> until you delete it. When you delete your account, sending stops at once, and you have 30 days to
					change your mind. Then your newsletters, subscribers, campaigns and images are deleted for good.
				</li>
				<li>
					<strong>After that:</strong> payment records, and a scrambled form of your email address with the dates of your account, so we can notice abuse.
				</li>
				<li>
					<strong>Subscribers you delete:</strong> if they had unsubscribed, bounced or complained, we keep a scrambled form of their address while your account
					exists, so they&apos;re never emailed by mistake.
				</li>
				<li>
					<strong>Addresses that don&apos;t exist:</strong> we keep a scrambled form for 180 days, so no account emails them. Known spam traps stay longer.
				</li>
				<li>
					<strong>Backups:</strong> deleted data can stay in them until they expire.
				</li>
			</ul>
		</>,
	],
	[
		"cookies",
		"Cookies",
		<>
			<p>
				This website and the app set two cookies for our own analytics. One recognizes your browser for up to a year after your last visit. The other groups what
				you do in one visit, and ends after 30 minutes without activity. We have no ads. This website also remembers your light or dark theme in your browser.
			</p>
			<p>
				<strong>Your choice:</strong> if your browser&apos;s time zone is in Europe, we ask before we set them, and everything works the same if you say no.
				Anyone can change their answer with the Cookies button at the bottom of this website. It covers the app too, and one more cookie remembers it for 180
				days.
			</p>
			<p>
				The app also uses the cookies it needs: to keep you signed in, and to remember choices like the sign-in method you used last and the newsletter you have
				open.
			</p>
			<p>Our analytics don&apos;t run on newsletters&apos; own websites, on their signup forms or in their emails.</p>
		</>,
	],
	[
		"your-rights",
		"Your rights",
		<>
			<p>
				You can export your contacts and delete your account in the app. You can also ask us for a copy of your data, or ask us to correct it, delete it or stop
				using it in some ways. Write to {EMAIL}. We answer within 30 days, and we may check that it&apos;s really you first.
			</p>
			<p>
				These rights come from laws like the GDPR and California&apos;s privacy law, and we give them to everyone. Using them never makes your service worse. If
				you&apos;re in the EU or the UK, you can also complain to your data protection authority.
			</p>
			<p>To stop getting a newsletter, use the unsubscribe link in any of its emails.</p>
		</>,
	],
	[
		"security",
		"Security",
		<p key="security">
			Connections are encrypted, sign-in codes are stored scrambled, and each account&apos;s data is kept apart from the others. No service is perfectly safe. If a
			breach affects your data, we&apos;ll tell you as the law requires.
		</p>,
	],
	["children", "Children", <p key="children">MailAsGo accounts are for people 18 and over. We don&apos;t knowingly collect data from children under 13.</p>],
	[
		"changes",
		"Changes and contact",
		<>
			<p>When this page changes, we update the date at the top. We email account owners before a change that matters.</p>
			<p>
				{COMPANY.name}, {COMPANY.address}. Write to {EMAIL}.
			</p>
		</>,
	],
];

export default function PrivacyPage() {
	return (
		<ArticleLegal
			title="Privacy"
			intro={
				<p>
					MailAsGo is run by {COMPANY.name} (&ldquo;we&rdquo;). We collect what we need to send newsletters, and we don&apos;t sell it. Our{" "}
					<Link href="/terms">Terms</Link> cover the rest.
				</p>
			}
			sections={SECTIONS}
		/>
	);
}
