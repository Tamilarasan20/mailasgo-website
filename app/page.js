import { ChevronRight, CircleCheck, Coins, Mail, Send, UserPlus } from "lucide-react";
import { AgentLogos, ApprovalCard, Ask, Tool } from "@/components/AgentChat";
import CallToAction from "@/components/CallToAction";
import Faq from "@/components/Faq";
import { FeatureRow, LinkMore, StartButtons } from "@/components/Feature";
import HeroHeadline from "@/components/HeroHeadline";
import HeroScenes from "@/components/HeroScenes";
import JobTabs from "@/components/JobTabs";
import JsonLd from "@/components/JsonLd";
import LandingPreview from "@/components/LandingPreview";
import Link from "@/components/LinkSite";
import MoveFrom from "@/components/MoveFrom";
import SectionTitle from "@/components/SectionTitle";
import Sky from "@/components/Sky";
import SliderCredits from "@/components/SliderCredits";
import StatsDelivery from "@/components/StatsDelivery";
import { Flow, Tile, TileRow } from "@/components/Tiles";
import { getComparisons } from "@/lib/comparisons";
import { getSiteSchema } from "@/lib/identity";
import { getOfferFor, splitOffers } from "@/lib/offers";
import { getQuestions } from "@/lib/questions";
import { getSiteData } from "@/lib/site-data";

export async function generateMetadata() {
	const data = await getSiteData();
	if (data.monthlyFrom) {
		return {
			title: { absolute: `MailAsGo · Newsletters from ${data.monthlyFrom.price} a month, unlimited subscribers` },
			description: `Send ${data.monthlyFrom.emails} emails a month for ${data.monthlyFrom.price}, with unlimited contacts and every feature. Or pay once for credits that never expire.`,
			alternates: { canonical: "/" },
		};
	}
	return {
		title: { absolute: "MailAsGo · Pay-as-you-go newsletters with unlimited subscribers" },
		description: `Pay-as-you-go email for newsletters. Credits never expire and contacts are unlimited. From ${data.fromPrice} for ${data.fromEmails} emails.`,
		alternates: { canonical: "/" },
	};
}

export default async function HomePage() {
	const data = await getSiteData();
	const questions = getQuestions(data);
	return (
		<main className="overflow-x-clip">
			<JsonLd data={getSiteSchema(data)} />
			<Hero data={data} />
			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="What do you want to send?" />
				<JobTabs />
			</section>
			<Parts />
			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="Take a look inside." soft="Click around." />
				<LandingPreview />
			</section>
			<Agents />
			<InTheBox />
			<PerEmail data={data} />
			<StatsDelivery data={data} />
			<Pricing data={data} />
			<MoveFrom />
			<Faq questions={Object.values(questions).filter(Boolean)} />
			<CallToAction data={data} place="home_end" title="Bring your list. Pay for email, not people." />
		</main>
	);
}

function Hero({ data }) {
	return (
		<section className="wrap grid items-center gap-10 pt-10 pb-16 sm:pt-14 sm:pb-24 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
			<div>
				<HeroHeadline comparisons={getComparisons(data.dearestRateCents)} monthlyPrice={data.monthlyFrom?.price} />
				<p className="mt-6 max-w-md text-lg text-muted-foreground sm:text-xl">
					{data.monthlyFrom
						? "Unlimited contacts and every feature. Pay monthly, or once."
						: `Buy emails once, use them whenever you send. From ${data.fromPrice} for ${data.fromEmails} emails.`}
				</p>
				<StartButtons place="hero" second={["/pricing", "See pricing"]} className="mt-8" />
				<div className="mt-10 flex items-center gap-4 text-[15px] text-muted-foreground">
					<AgentLogos size={26} className="gap-2" />
					<Link href="/ai" className="font-medium underline-offset-4 hover:text-foreground hover:underline">
						Works with your AI
					</Link>
				</div>
			</div>
			<HeroScenes />
		</section>
	);
}

function Parts() {
	const parts = [
		{
			href: "/newsletters",
			tone: "day",
			title: "Newsletters",
			text: "Write it, send it, read the numbers.",
			drawing: <TileRow icon={Mail} title="Growing a list for free" text="The Growth Letter" end="8:00" />,
		},
		{
			href: "/automations",
			tone: "dusk",
			title: "Automations",
			text: "Set it up once. It keeps going.",
			drawing: (
				<Flow
					steps={[
						[UserPlus, "Someone joins", "Your newsletter"],
						[Send, "Welcome them", "Right away"],
					]}
				/>
			),
		},
		{
			href: "/contacts",
			tone: "dawn",
			title: "Contacts",
			text: "Keep everyone. It costs nothing.",
			drawing: (
				<Tile className="flex items-end justify-between p-4">
					<span>
						<span className="block text-[13px] text-muted-foreground">Active contacts</span>
						<span className="font-display text-4xl font-[450] tracking-[-0.03em] tabular-nums">10,482</span>
					</span>
					<span className="text-sm font-medium">$0 a month</span>
				</Tile>
			),
		},
	];
	return (
		<section className="wrap py-16 sm:py-24">
			<SectionTitle title="Newsletters, automations, contacts." soft="All in one place." />
			<ul className="grid gap-3 lg:grid-cols-3">
				{parts.map(({ href, tone, title, text, drawing }) => (
					<li key={href}>
						<Link href={href} className="group block rounded-[1.75rem] outline-none focus-visible:ring-3 focus-visible:ring-ring">
							<Sky tone={tone} className="flex h-[26rem] flex-col p-7">
								<h3 className="font-display text-3xl font-[450] tracking-[-0.03em]">{title}</h3>
								<p className="mt-2 text-[17px] text-foreground/80">{text}</p>
								<div aria-hidden className="my-auto transition-transform duration-300 group-hover:-translate-y-1">
									{drawing}
								</div>
								<span className="pill-soft flex h-9 w-fit items-center gap-1 rounded-full px-4 text-sm font-medium">
									Explore <ChevronRight className="size-4" />
								</span>
							</Sky>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}

function Agents() {
	return (
		<section id="agents" className="wrap scroll-mt-20 py-16 sm:py-24">
			<SectionTitle title="Tell your agent." soft="Approve the send.">
				ChatGPT, Claude or Cursor does the work. Nothing goes out until you say so.
			</SectionTitle>
			<Sky tone="night" aria-hidden className="grid items-center gap-10 p-5 py-10 sm:p-12 lg:grid-cols-[1.25fr_1fr]">
				<div className="flex flex-col gap-4">
					<Ask>Write Tuesday&apos;s issue from my notes. Keep it short.</Ask>
					<Tool name="create_campaign" result="Draft saved" />
					<Tool name="send_test_email" result="Test sent to you" />
					<Ask>Good. Schedule it for 8.</Ask>
					<Tool name="schedule_campaign" result="Waiting for you" isWaiting />
				</div>
				<ApprovalCard className="mx-auto" />
			</Sky>
			<div className="mt-6 flex flex-wrap justify-center gap-x-8">
				<LinkMore href="/ai">How it works</LinkMore>
				<LinkMore href="/docs/mcp">Connect your agent</LinkMore>
			</div>
		</section>
	);
}

const BOX = [
	{
		title: "Send",
		links: [
			["/newsletters", "Campaigns"],
			["/newsletters#schedule", "Scheduling"],
			["/newsletters#themes", "Themes and templates"],
			["/automations", "Automations"],
			["/newsletters#report", "Reports"],
		],
	},
	{
		title: "Grow",
		links: [
			["/newsletters#website", "Newsletter website"],
			["/contacts#signups", "Signup forms"],
			["/contacts#signups", "Double opt-in"],
			["/contacts#segments", "Segments and tags"],
			["/migrate", "Imports"],
		],
	},
	{
		title: "Connect",
		links: [
			["/ai", "AI agents"],
			["/docs/api", "API"],
			["/docs/webhooks", "Webhooks"],
			["/help/sender-addresses", "Your own domain"],
			["/open", "Deliverability"],
		],
	},
];

function InTheBox() {
	return (
		<section id="features" className="wrap scroll-mt-20 py-16 sm:py-24">
			<h2 className="display-2">
				Everything in the box. <span className="text-muted-foreground">Always included.</span>
			</h2>
			<div className="mt-10 grid gap-x-12 gap-y-10 sm:mt-14 md:grid-cols-3">
				{BOX.map(({ title, links }) => (
					<div key={title}>
						<h3 className="pb-3 text-[15px] text-muted-foreground">{title}</h3>
						<ul className="divide-y divide-border border-t border-border">
							{links.map(([href, label]) => (
								<li key={label}>
									<Link href={href} className="group flex items-center justify-between py-4 text-lg font-medium">
										{label}
										<ChevronRight aria-hidden className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
									</Link>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</section>
	);
}

function PerEmail({ data }) {
	const { monthlyFrom } = data;
	const plan = monthlyFrom && getOfferFor(splitOffers(data.packs).monthly, 40_000);
	return (
		<FeatureRow
			title="Pay for emails,"
			soft="not for people."
			text="Other platforms charge for the size of your list. Here a big list costs nothing to keep."
			points={[
				[Coins, monthlyFrom ? `Pick a plan, from ${monthlyFrom.price} a month` : `Buy a pack, from ${data.fromPrice}`],
				[Send, monthlyFrom ? "Your emails refill every month" : "One email to one reader uses one credit"],
				[CircleCheck, monthlyFrom ? "Or pay once, for credits that never expire" : "Top up when you run low, or don't"],
			]}
			more={["/pricing", "How it works"]}
			flip
		>
			<Sky tone="day" className="grid place-items-center px-5 py-14 sm:px-12 sm:py-20">
				<Tile className="w-full max-w-sm rounded-3xl p-6">
					<p className="text-[15px] text-muted-foreground">An example</p>
					<dl className="mt-4 divide-y divide-border">
						{[
							["Subscribers", "40,000"],
							["Issues a month", "1"],
							["Emails a month", "40,000"],
							plan ? [`The ${plan.emails} plan`, `${plan.price} a month`] : ["A 75,000 pack lasts", "Almost 2 months"],
							["Cost of keeping the list", "$0"],
						].map(([label, value]) => (
							<div key={label} className="flex justify-between gap-4 py-3.5 text-[15px]">
								<dt className="text-muted-foreground">{label}</dt>
								<dd className="font-medium whitespace-nowrap tabular-nums">{value}</dd>
							</div>
						))}
					</dl>
				</Tile>
			</Sky>
		</FeatureRow>
	);
}

function Pricing({ data }) {
	return (
		<section id="pricing" className="wrap scroll-mt-20 py-16 sm:py-24">
			<SectionTitle title="One price. Every feature.">Your subscribers are always free.</SectionTitle>
			<SliderCredits packs={data.packs} freeMonths={data.freeMonths} initialIndex={1} />
			<div className="mt-6 text-center">
				<LinkMore href="/pricing">See every price</LinkMore>
			</div>
		</section>
	);
}
