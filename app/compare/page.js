import CallToAction from "@/components/CallToAction";
import Faq from "@/components/Faq";
import { DEFINITION, NOT_MAILGO } from "@/lib/identity";
import { getFreePlan } from "@/lib/limits";
import { getSiteData } from "@/lib/site-data";
import { cn } from "@/lib/utils";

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
	["How you pay", data.monthlyFrom ? "Monthly plan, or credits paid once" : "Credits, paid once", "Subscription", "Subscription", "Subscription"],
	["Starts at", data.monthlyFrom ? `${data.monthlyFrom.price} a month for ${data.monthlyFrom.emails} emails` : `${data.fromPrice} once for ${data.fromEmails} emails`, "$19 a month for 20,000 emails", "$10 a month for about 20,000 emails", "$15.20 a month for 5,000 emails"],
	["Unused emails", data.monthlyFrom ? "Plan emails reset each month. Credits never expire" : "Credits never expire", "Count restarts each month", "Don't roll over", "Not stated"],
	["Contacts", data.plans ? "Unlimited with any pack or paid plan" : "Unlimited, no cap", "10,000 on the $19 plan", "Unlimited on paid plans", "1,000 a month on the $15.20 plan"],
	["Free plan", data.plans ? `${getFreePlan(data.plans).emails} emails a month` : "No", "No", "5,000 emails a month", "200 emails a month"],
	["AI agents (MCP)", "Yes", "Yes", "Yes", "Yes"],
	["Newsletter website", "Yes", "Yes", "Not stated", "Not stated"],
];

const CHOICES = [
	["MailAsGo", "You send a newsletter, your list is growing, and you want the choice to pay monthly or once."],
	["MailCheap", "You want the original open-source project, or to run it on your own server."],
	["Unitpost", "You're building an app and need password resets, receipts or SMS next to your marketing email."],
	["Mailgo", "You do cold sales outreach. MailAsGo only allows email to people who agreed to get it."],
];

const QUESTIONS = [
	["Is MailAsGo the same as Mailgo?", `No. ${NOT_MAILGO}`],
	[
		"Is MailAsGo the same as MailCheap?",
		"No. MailAsGo is built on the open-source MailCheap project and run separately. The main differences are contacts and how you pay: MailCheap's plans have a contact limit and MailAsGo's packs and paid plans have none, and MailAsGo also sells credits you pay for once, which never expire.",
	],
];

export default async function ComparePage() {
	const data = await getSiteData();
	return (
		<main className="overflow-x-clip">
			<header className="wrap pt-12 pb-10 sm:pt-20 sm:pb-14">
				<h1 className="display-1 max-w-4xl text-balance">
					MailAsGo vs <span className="text-muted-foreground">MailCheap, Unitpost and Mailgo</span>
				</h1>
				<p className="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">{DEFINITION}</p>
			</header>

			<section className="wrap pb-16 sm:pb-24">
				<div className="overflow-x-auto rounded-[1.75rem] bg-panel p-2" tabIndex={0} role="region" aria-label="Comparison table">
					<table className="w-full min-w-[56rem] border-separate border-spacing-0 text-left text-[15px]">
						<thead>
							<tr>
								<td className="p-4" />
								{NAMES.map((name, index) => (
									<th key={name} scope="col" className={cn("p-4 text-lg font-medium", index === 0 && "rounded-t-3xl bg-background")}>
										{name}
									</th>
								))}
							</tr>
						</thead>
						<tbody className="[&_tr:last-child>td:nth-child(2)]:rounded-b-3xl">
							{getRows(data).map(([label, ...values]) => (
								<tr key={label}>
									<th scope="row" className="border-t border-border p-4 align-top font-normal text-muted-foreground">
										{label}
									</th>
									{values.map((value, index) => (
										<td key={NAMES[index]} className={cn("border-t border-border p-4 align-top", index === 0 && "bg-background font-medium")}>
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
			</section>

			<section className="wrap py-16 sm:py-24">
				<h2 className="display-2">Which one fits</h2>
				<ul className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2">
					{CHOICES.map(([name, text], index) => (
						<li key={name} className={cn("rounded-[1.75rem] p-7 sm:p-9", index === 0 ? "sky sky-day" : "bg-panel")}>
							<h3 className="font-display text-3xl font-[450] tracking-[-0.03em]">{name}</h3>
							<p className={cn("mt-4 text-[17px] text-pretty", index > 0 && "text-muted-foreground")}>{text}</p>
						</li>
					))}
				</ul>
			</section>

			<Faq questions={QUESTIONS} />
			<CallToAction data={data} place="compare_end" />
		</main>
	);
}
