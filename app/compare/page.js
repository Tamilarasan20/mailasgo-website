import { ArrowRight } from "lucide-react";
import Link from "@/components/LinkSite";
import { Button } from "@/components/ui/button";
import { DEFINITION, NOT_MAILGO } from "@/lib/identity";
import { getSiteData } from "@/lib/site-data";

export const metadata = {
	title: { absolute: "MailAsGo vs MailCheap, Unitpost and Mailgo" },
	description: "How MailAsGo compares with MailCheap, Unitpost and Mailgo on price, contact limits and what each one is for.",
	alternates: { canonical: "/compare" },
};

// Read on each company's own pages: mailcheap.ai/pricing, unitpost.com/pricing and mailgo.ai/price. Check them again, and
// change the date, with every edit.
const CHECKED_ON = "December 29, 2026";
const NAMES = ["MailAsGo", "MailCheap", "Unitpost", "Mailgo"];
const getRows = (data) => [
	["Made for", "Newsletters", "Newsletters", "Product and marketing email, and SMS", "Cold sales email"],
	["How you pay", "Credits, paid once. Monthly plans for large lists", "Subscription", "Subscription", "Subscription"],
	["Starts at", `${data.fromPrice} once for ${data.fromEmails} emails`, "$19 a month for 20,000 emails", "$10 a month for about 20,000 emails", "$15.20 a month for 5,000 emails"],
	["Unused emails", "Credits never expire", "Count restarts each month", "Don't roll over", "Not stated"],
	["Contacts", "Unlimited, no cap", "10,000 on the $19 plan", "Unlimited on paid plans", "1,000 a month on the $15.20 plan"],
	["Free plan", "No", "No", "5,000 emails a month", "200 emails a month"],
	["AI agents (MCP)", "Yes", "Yes", "Yes", "Yes"],
	["Newsletter website", "Yes", "Yes", "Not stated", "Not stated"],
];

const CHOICES = [
	["MailAsGo", "You send a newsletter, your schedule varies, and you'd rather not pay in months you don't send."],
	["MailCheap", "You send about the same amount every month and prefer a subscription, or want to run the open-source version on your own server."],
	["Unitpost", "You're building an app and need password resets, receipts or SMS next to your marketing email."],
	["Mailgo", "You do cold sales outreach. MailAsGo only allows email to people who agreed to get it."],
];

export default async function ComparePage() {
	const data = await getSiteData();
	return (
		<main className="px-4 pt-16 pb-28 sm:px-6 sm:pt-24 lg:px-8">
			<div className="mx-auto max-w-5xl">
				<header className="max-w-3xl">
					<h1 className="font-display text-4xl leading-[1.05] font-[500] tracking-[-0.035em] text-balance sm:text-6xl">MailAsGo vs MailCheap, Unitpost and Mailgo</h1>
					<p className="mt-6 text-lg text-pretty text-muted-foreground">{DEFINITION}</p>
				</header>

				<div className="mt-12 overflow-x-auto rounded-2xl border border-border/70 bg-card" tabIndex={0} role="region" aria-label="Comparison table">
					<table className="w-full min-w-[52rem] text-left text-sm">
						<thead>
							<tr className="border-b border-border/70">
								<td className="p-4" />
								{NAMES.map((name) => (
									<th key={name} scope="col" className="p-4 text-base font-medium">
										{name}
									</th>
								))}
							</tr>
						</thead>
						<tbody className="divide-y divide-border/70">
							{getRows(data).map(([label, ...values]) => (
								<tr key={label}>
									<th scope="row" className="p-4 align-top font-normal text-muted-foreground">
										{label}
									</th>
									{values.map((value, index) => (
										<td key={NAMES[index]} className={index === 0 ? "p-4 align-top font-medium" : "p-4 align-top"}>
											{value}
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="mt-4 text-sm text-pretty text-muted-foreground">
					From each company&apos;s own website on {CHECKED_ON}. Mailgo&apos;s price is its lowest listed one; the others are paid monthly. Prices change, so check theirs before you choose.
				</p>

				<section className="mt-20 max-w-3xl">
					<h2 className="font-display text-3xl font-[480] tracking-[-0.03em] sm:text-4xl">Which one fits</h2>
					<dl className="mt-6 flex flex-col gap-5">
						{CHOICES.map(([name, text]) => (
							<div key={name}>
								<dt className="font-medium">{name}</dt>
								<dd className="mt-1 text-pretty text-muted-foreground">{text}</dd>
							</div>
						))}
					</dl>
				</section>

				<section className="mt-16 max-w-3xl">
					<h2 className="font-display text-3xl font-[480] tracking-[-0.03em] sm:text-4xl">Is MailAsGo the same as Mailgo?</h2>
					<p className="mt-4 text-pretty text-muted-foreground">No. {NOT_MAILGO}</p>
				</section>

				<section className="mt-16 max-w-3xl">
					<h2 className="font-display text-3xl font-[480] tracking-[-0.03em] sm:text-4xl">Is MailAsGo the same as MailCheap?</h2>
					<p className="mt-4 text-pretty text-muted-foreground">
						No. MailAsGo is built on the open-source MailCheap project and run separately. The main difference is how you pay: MailCheap is a subscription with a monthly email limit, and MailAsGo sells credits that never expire.
					</p>
				</section>

				<Button asChild size="lg" className="mt-14">
					<Link href="/signin" data-ml-goal="signup_click" data-ml-goal-place="compare_end">
						Get started
						<ArrowRight data-icon="inline-end" />
					</Link>
				</Button>
			</div>
		</main>
	);
}
