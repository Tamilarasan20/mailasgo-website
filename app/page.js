import Link from "@/components/LinkSite";
import { ArrowRight, FileUp, Mail, Users } from "lucide-react";
import HeroHeadline from "@/components/HeroHeadline";
import JsonLd from "@/components/JsonLd";
import LandingAgents from "@/components/LandingAgents";
import LandingFeatures from "@/components/LandingFeatures";
import LandingPreview from "@/components/LandingPreview";
import SectionTitle from "@/components/SectionTitle";
import StatsDelivery from "@/components/StatsDelivery";
import SliderCredits from "@/components/SliderCredits";
import { Button } from "@/components/ui/button";
import { getComparisons } from "@/lib/comparisons";
import { getFaqSchema, getSiteSchema, NOT_MAILGO } from "@/lib/identity";
import { getSiteData } from "@/lib/site-data";

export async function generateMetadata() {
	const data = await getSiteData();
	return {
		title: { absolute: "MailAsGo · Pay-as-you-go newsletters with unlimited subscribers" },
		description: `Pay-as-you-go email for newsletters. Credits never expire and contacts are unlimited. From ${data.fromPrice} for ${data.fromEmails} emails.`,
		alternates: { canonical: "/" },
	};
}

export default async function HomePage() {
	const data = await getSiteData();
	return (
		<main className="overflow-x-clip">
			<JsonLd data={getSiteSchema(data)} />
			<JsonLd data={getFaqSchema(getQuestions(data))} />
			<Hero data={data} />
			<StatsDelivery data={data} />
			<Agents />
			<Features />
			<HowCreditsWork data={data} />
			<Truths data={data} />
			<WhyMailAsGo />
			<Pricing data={data} />
			<Faq data={data} />
			<FinalCall data={data} />
		</main>
	);
}

function Hero({ data }) {
	return (
		<section className="relative px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:px-8">
			<div
				aria-hidden
				className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] [background-image:radial-gradient(color-mix(in_oklab,var(--color-foreground)_14%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
			/>
			<div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
				<p className="mb-7 rounded-full border border-border/70 bg-card/60 px-4 py-1.5 text-sm font-medium text-foreground/85 backdrop-blur sm:text-base">
					No subscription · Credits never expire · Unlimited subscribers
				</p>
				<HeroHeadline comparisons={getComparisons(data.dearestRateCents)} />
				<p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
					Buy emails once and use them whenever you send. From {data.fromPrice} for {data.fromEmails} emails.
				</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<Button asChild size="lg">
						<Link href="/signin" data-ml-goal="signup_click" data-ml-goal-place="hero">
							Get started
							<ArrowRight data-icon="inline-end" />
						</Link>
					</Button>
					<Button asChild size="lg" variant="outline">
						<Link href="/#pricing">See pricing</Link>
					</Button>
				</div>
			</div>
			<div className="relative mt-16 sm:mt-20">
				<LandingPreview />
			</div>
		</section>
	);
}

function Truths({ data }) {
	return (
		<section className="px-4 pb-24 sm:px-6 lg:px-8">
			<div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-border/70 bg-card sm:grid-cols-3">
				{[
					["$0", "a month when you don't send"],
					["Unlimited", "subscribers on every pack"],
					[data.bestRate, "per 1,000 emails, at the largest pack"],
				].map(([value, label], index) => (
					<div key={index} className="flex flex-col items-center gap-2 border-border/70 px-6 py-8 text-center not-first:border-t sm:not-first:border-t-0 sm:not-first:border-l">
						<span className="flex h-14 items-center font-display text-5xl font-[440] tracking-[-0.03em] tabular-nums">{value}</span>
						<span className="text-sm text-muted-foreground">{label}</span>
					</div>
				))}
			</div>
		</section>
	);
}

function Agents() {
	return (
		<section id="agents" className="scroll-mt-20 px-4 pt-24 pb-12 sm:px-6 lg:px-8">
			<SectionTitle title="Tell your agent. Approve the send.">
				ChatGPT, Claude, Cursor or Codex writes, tests and schedules your newsletter through MailAsGo, and asks you before it goes out.
			</SectionTitle>
			<LandingAgents />
		</section>
	);
}

function Features() {
	return (
		<section id="features" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
			<SectionTitle title="The rest is built in">Every feature comes with every pack. No upgrades, no add-ons.</SectionTitle>
			<LandingFeatures />
		</section>
	);
}

function HowCreditsWork({ data }) {
	const steps = [
		["Buy a pack", `From ${data.fromPrice} for ${data.fromEmails} emails. One payment, nothing recurring.`],
		["Send when you want", "One email to one reader uses one credit. A week off costs nothing."],
		["Top up when you run low", "Your credits never expire, so a pack lasts as long as you need it to."],
	];
	return (
		<section className="px-4 py-24 sm:px-6 lg:px-8">
			<SectionTitle title="Pay for emails, not for people">
				Most newsletter platforms charge by the size of your list, so you pay every month for readers who rarely open. MailAsGo charges for the emails you send.
			</SectionTitle>
			<div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
				{steps.map(([title, text], index) => (
					<div key={title} className="rounded-2xl border border-border/70 bg-card p-6">
						<span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
						<h3 className="mt-3 text-lg font-medium">{title}</h3>
						<p className="mt-1.5 text-sm text-pretty text-muted-foreground">{text}</p>
					</div>
				))}
			</div>
			<div className="mx-auto mt-4 max-w-5xl rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
				<p className="text-xs tracking-wide text-muted-foreground uppercase">An example</p>
				<p className="mt-3 max-w-3xl font-display text-2xl leading-snug font-[460] tracking-[-0.02em] text-pretty sm:text-3xl">
					40,000 subscribers and one issue a month is 40,000 emails. The 75,000 email pack covers almost two months, and the subscribers themselves cost nothing.
				</p>
			</div>
		</section>
	);
}

function WhyMailAsGo() {
	return (
		<section className="px-4 py-24 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-2xl">
				<h2 className="font-display text-4xl leading-[1.08] font-[480] tracking-[-0.03em] sm:text-5xl">Why MailAsGo</h2>
				<div className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-pretty text-foreground/85">
					<p>
						Newsletter platforms bill you for the size of your list. Every reader you gain raises your price, even the ones who haven&apos;t opened an email in a year.
					</p>
					<p>That never made sense to us. What costs money is sending email, so that&apos;s the only thing MailAsGo charges for.</p>
					<p>We built it around three ideas:</p>
					<ol className="flex list-decimal flex-col gap-3 pl-6">
						<li>
							<strong className="font-medium text-foreground">Pay as you go.</strong> Buy credits, send, top up. Nothing expires and nothing renews on its own.
						</li>
						<li>
							<strong className="font-medium text-foreground">Every subscriber is free.</strong> Grow your list as big as you like, and keep the readers who only open now and then.
						</li>
						<li>
							<strong className="font-medium text-foreground">Built on open source.</strong> MailAsGo runs on the open-source MailCheap project.
						</li>
					</ol>
					<p className="text-muted-foreground">— TK, founder of MailAsGo</p>
				</div>
			</div>
		</section>
	);
}

function Pricing({ data }) {
	return (
		<section id="pricing" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
			<SectionTitle title="Every feature, with every pack">
				Credits for the emails you send, and monthly plans for large lists. Your subscribers are always free.
			</SectionTitle>
			<div className="mx-auto max-w-5xl">
				<SliderCredits packs={data.packs} freeMonths={data.freeMonths} initialIndex={1} />
				<p className="mt-8 text-center text-sm text-muted-foreground">
					More than {data.packs.at(-1).emails} emails a month?{" "}
					<a href="mailto:hello@mailasgo.com" className="font-medium text-foreground underline underline-offset-4">
						Write to us
					</a>
				</p>
			</div>
		</section>
	);
}

const getQuestions = (data) => [
	[
		"How do you keep my emails out of spam?",
		"Every email is signed with DKIM, SPF and DMARC and carries a one-click unsubscribe. A first send to new contacts goes out in steps and stops if bounces climb, and readers who stopped opening are cleaned out of your list. New newsletters start with double opt-in on, so people join only after they confirm by email. We also approve every new account's first campaign by hand.",
	],
	[
		"Why do you charge per email and not per subscriber?",
		"Because sending is what costs money. Charging by list size makes you pay every month for readers who rarely open. With MailAsGo a quiet month costs nothing, and a big list costs no more to keep.",
	],
	["Do my credits expire?", "No. Credits you buy stay on your account until you use them, whether that takes a week or two years."],
	["What counts as one email?", "One email delivered to one subscriber uses one credit. A campaign to 5,000 subscribers uses 5,000 credits. Test emails to yourself count too."],
	["Is there a limit on contacts?", "No. Contacts are unlimited. You can have as many subscribers as you like on any pack or plan. You only pay when you email them."],
	[
		"How does it work with my AI agent?",
		"MailAsGo has an MCP server and a full API. ChatGPT and Claude connect with your MailAsGo sign-in; coding agents like Cursor and Codex use an API key. Your agent can write, schedule and send campaigns, manage contacts and read the stats.",
	],
	["Can I bring my list from another platform?", "Yes. Export a CSV from beehiiv, Substack, Mailchimp or anywhere else and import it. Everyone on it must have agreed to get your newsletter: you confirm that and say how they signed up. Addresses that can't receive email are left out, and your first send goes out in steps."],
	["Do I need my own domain?", "Yes, you send from your own domain. We show you each DNS record to add and check it for you."],
	["What happens when I run out of credits?", "Nothing is lost. Your list, drafts and website stay as they are, and sending waits until you buy more credits."],
	[
		"What are the monthly plans for?",
		`If you send millions of emails a month, a plan costs less per email: ${data.packs
			.filter((pack) => pack.monthly)
			.map((pack) => `${pack.emails} emails for ${pack.price}`)
			.join(" or ")} a month. Unused plan emails reset each month, so packs suit most newsletters better.`,
	],
	["Is there a free trial?", `There's no trial, and no subscription to cancel either. The smallest pack is ${data.fromPrice} for ${data.fromEmails} emails, and its credits never expire.`],
	["Is MailAsGo the same as Mailgo?", `No. ${NOT_MAILGO}`],
	["Who is behind MailAsGo?", "MailAsGo is run by TK. Write to hello@mailasgo.com with any question and you'll get a reply from a person."],
];

function Faq({ data }) {
	return (
		<section id="faq" className="scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
			<div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
				<div>
					<h2 className="font-display text-4xl leading-[1.08] font-[480] tracking-[-0.03em] sm:text-5xl">Questions</h2>
					<p className="mt-4 text-muted-foreground">
						Something else?{" "}
						<a href="mailto:hello@mailasgo.com" className="font-medium text-foreground underline underline-offset-4">
							hello@mailasgo.com
						</a>
					</p>
				</div>
				<div className="divide-y divide-border/70 border-y border-border/70">
					{getQuestions(data).map(([question, answer]) => (
						<details key={question} className="group">
							<summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
								{question}
								<span aria-hidden className="text-xl leading-none text-muted-foreground transition-transform group-open:rotate-45">
									+
								</span>
							</summary>
							<p className="pb-5 text-pretty text-muted-foreground">{answer}</p>
						</details>
					))}
				</div>
			</div>
		</section>
	);
}

function FinalCall({ data }) {
	return (
		<section className="px-4 pt-16 pb-28 sm:px-6 lg:px-8">
			<div className="mx-auto flex max-w-3xl flex-col items-center text-center">
				<div aria-hidden className="mb-10 flex items-center gap-3">
					<span className="flex size-12 items-center justify-center rounded-2xl border border-border/70 bg-card">
						<FileUp className="size-5" />
					</span>
					<span className="w-16 border-t border-dashed border-muted-foreground/50" />
					<span className="flex size-12 items-center justify-center rounded-2xl border border-border/70 bg-card">
						<Users className="size-5" />
					</span>
					<span className="w-16 border-t border-dashed border-muted-foreground/50" />
					<span className="flex size-12 items-center justify-center rounded-2xl bg-foreground text-background">
						<Mail className="size-5" />
					</span>
				</div>
				<h2 className="font-display text-5xl leading-[1.02] font-[480] tracking-[-0.035em] text-balance sm:text-6xl">
					Bring your list.
					<br />
					Pay for what you send.
				</h2>
				<p className="mt-6 max-w-md text-lg text-pretty text-muted-foreground">
					Import a CSV from any platform. From {data.fromPrice} for {data.fromEmails} emails, and your subscribers are free.
				</p>
				<Button asChild size="lg" className="mt-8">
					<Link href="/signin" data-ml-goal="signup_click" data-ml-goal-place="home_end">
						Get started
						<ArrowRight data-icon="inline-end" />
					</Link>
				</Button>
			</div>
		</section>
	);
}
