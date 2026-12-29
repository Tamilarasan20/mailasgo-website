import Link from "@/components/LinkSite";
import { ArrowRight, BadgeCheck, Ban, FileCheck, ListChecks, MailCheck, ShieldBan, Timer, UserCheck } from "lucide-react";
import ChartWeeks from "@/components/ChartWeeks";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { formatCompact, formatDate, formatDeliveryRate, formatNumber, formatPercent, formatSmallPercent } from "@/lib/format";
import { getSiteData } from "@/lib/site-data";

export const metadata = {
	title: { absolute: "MailAsGo deliverability · How your emails reach the inbox" },
	description: "How MailAsGo keeps your newsletter out of spam: the limits every send is held to, and the checks before it goes out.",
	alternates: { canonical: "/open" },
};

// MailAsGo's delivery numbers, once there are enough to publish. Until then, the limits every send is held to.
export default async function OpenPage() {
	const data = await getSiteData();
	const { stats } = data;
	return (
		<main className="overflow-x-clip">
			<Numbers data={data} />
			{stats && <Weeks data={data} />}
			{stats && <HowWeCount data={data} />}
			<Protection data={data} />
			<FinalCall data={data} />
		</main>
	);
}

function Numbers({ data }) {
	const { stats, firstSend } = data;
	const { pause } = data.limits;
	const items = stats
		? [
				[formatDeliveryRate(stats.deliveryRate), "Delivery rate", "Delivered, out of delivered and hard bounced"],
				[formatCompact(stats.delivered), "Emails delivered", "Accepted by your readers' mailbox providers"],
				[formatSmallPercent(stats.complaintRate), "Spam complaint rate", "Marked as spam, out of emails sent"],
			]
		: [
				[formatPercent(pause.bounceRate), "Bounce limit", "A send that reaches it in hard bounces pauses on its own"],
				[formatPercent(pause.complaintRate), "Spam complaint limit", "Under the 0.1% Gmail asks senders to stay below"],
				[formatNumber(firstSend.emails), "First step of a first send", "The rest of your list follows once its results are in. Contacts are unlimited"],
			];
	return (
		<section className="relative px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:px-8">
			<div
				aria-hidden
				className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] [background-image:radial-gradient(color-mix(in_oklab,var(--color-foreground)_14%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
			/>
			<div className="relative mx-auto max-w-6xl">
				<header className="mx-auto flex max-w-2xl flex-col items-center text-center">
					<h1 className="font-display text-[2.6rem] leading-[1.02] font-[520] tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4rem]">
						{stats ? "Our delivery numbers, " : "Built to land "}
						<span className="bg-[linear-gradient(transparent_62%,color-mix(in_oklab,var(--color-foreground)_16%,transparent)_62%)]">{stats ? "in the open" : "in the inbox"}</span>
					</h1>
					<p className="mt-6 max-w-xl text-lg text-balance text-muted-foreground">
						{stats
							? "How many of the emails we send arrive, bounce or get marked as spam. Good weeks and bad ones."
							: "Every send is checked before it goes out and while it goes out. These are the limits it's held to."}
					</p>
				</header>
				<dl className="mt-12 grid overflow-hidden rounded-3xl border border-border/70 bg-card sm:mt-14 md:grid-cols-3">
					{items.map(([value, label, text]) => (
						<div key={label} className="flex flex-col border-border/70 px-6 py-7 not-first:border-t sm:px-8 sm:py-9 md:not-first:border-t-0 md:not-first:border-l">
							<dt className="text-[15px] font-medium tracking-tight">{label}</dt>
							<dd className="order-first mb-4 font-display text-[3.5rem] leading-[0.9] font-[440] tracking-[-0.04em] tabular-nums sm:text-[4.25rem]">{value}</dd>
							<dd className="mt-1 text-sm text-pretty text-muted-foreground">{text}</dd>
						</div>
					))}
				</dl>
				<p className="mt-4 text-center text-sm text-pretty text-muted-foreground">
					{stats ? (
						<>
							All time, since {formatDate(stats.since)}.{" "}
							<Link href="#count" className="font-medium whitespace-nowrap text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
								How we count
							</Link>
						</>
					) : (
						"MailAsGo is new. Our own delivery, bounce and spam rates will show here, live."
					)}
				</p>
			</div>
		</section>
	);
}

// A round top for the axis, above the highest week: 1, 2 or 5 times a power of ten.
function getAxisMax(highest) {
	const power = 10 ** Math.floor(Math.log10(Math.max(highest, 10)));
	return [1, 2, 5, 10].map((step) => step * power).find((value) => value >= highest);
}

function Weeks({ data }) {
	const { stats } = data;
	const { pause, block } = data.limits;
	const series = (key) => stats.weeks.map((week) => ({ week: week.week, value: week[key] ?? null }));
	const volumeMax = getAxisMax(Math.max(...stats.weeks.map((week) => week.delivered ?? 0)));
	const limitLines = (key) => [
		{ value: pause[key], label: `Pauses at ${formatPercent(pause[key])}` },
		{ value: block[key], label: `Blocks at ${formatPercent(block[key])}` },
	];
	const orNone = (value) => (value === null ? "None yet" : formatPercent(value));
	return (
		<section id="weeks" className="scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
			<SectionTitle title="Week by week" />
			<div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-2">
				<ChartWeeks
					title="Emails delivered"
					text="Accepted by mailbox providers."
					total={formatNumber(stats.delivered)}
					weeks={series("delivered")}
					max={volumeMax}
					ticks={[0, volumeMax / 2, volumeMax]}
					format={formatNumber}
					kind="bars"
				/>
				<ChartWeeks
					title="Delivery rate"
					text="Out of delivered and hard bounced."
					total={formatDeliveryRate(stats.deliveryRate)}
					weeks={series("deliveryRate")}
					min={0.94}
					max={1}
					ticks={[0.94, 0.96, 0.98, 1]}
					format={formatPercent}
				/>
				<ChartWeeks
					title="Hard bounces"
					text="A send pauses at the first line, and the account is blocked at the second."
					total={formatPercent(stats.bounceRate)}
					weeks={series("bounceRate")}
					max={0.06}
					ticks={[0, 0.02, 0.04, 0.06]}
					format={formatPercent}
					limits={limitLines("bounceRate")}
				/>
				<ChartWeeks
					title="Spam complaints"
					text="The same two limits. Gmail asks senders to stay under 0.1%."
					total={formatSmallPercent(stats.complaintRate)}
					weeks={series("complaintRate")}
					max={0.004}
					ticks={[0, 0.001, 0.002, 0.003, 0.004]}
					format={formatSmallPercent}
					limits={limitLines("complaintRate")}
				/>
				<div className="lg:col-span-2">
					<ChartWeeks
						title="Open rate"
						text={`Apple Mail opens emails for its readers, so opens run high: read it as a trend. Click rate, all time: ${orNone(stats.clickRate).toLowerCase()}.`}
						total={orNone(stats.openRate)}
						weeks={series("openRate")}
						max={1}
						ticks={[0, 0.25, 0.5, 0.75, 1]}
						format={formatPercent}
					/>
				</div>
			</div>
		</section>
	);
}

function HowWeCount({ data }) {
	return (
		<section id="count" className="scroll-mt-20 px-4 pb-20 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-3xl text-[15px] leading-7 text-pretty text-muted-foreground">
				<h2 className="mb-2 font-medium text-foreground">How we count</h2>
				<p>
					We count the emails customers send through MailAsGo: issues, automations, and welcome, confirmation and last-chance emails. Test emails and the
					accounts the MailAsGo team tests with are left out. Bounces and complaints are out of emails sent. Opens and clicks are out of issues delivered.
				</p>
				<p className="mt-3">
					Gmail doesn&apos;t report single complaints, so the complaint rate only covers the providers that do. A number, or a week, shows once{" "}
					{data.publishFrom.senders} senders and {formatNumber(data.publishFrom.emails)} emails are behind it. Weeks start on Monday, in UTC, and the page updates every
					hour.
				</p>
			</div>
		</section>
	);
}

function Protection({ data }) {
	const { firstSend } = data;
	const { pause, block } = data.limits;
	const items = [
		[
			BadgeCheck,
			"Your emails prove they're yours",
			"We give you each DNS record to add for your domain, for DKIM, SPF and DMARC, and check that they're in place.",
			"/help/sender-addresses",
		],
		[
			MailCheck,
			"Signups confirm by email",
			"Double opt-in is on by default for new newsletters: people get an email with a link, and only join once they click it. An owner can turn it off.",
			"/help/contacts",
		],
		[
			FileCheck,
			"Imports need permission",
			"Everyone on an imported list must have agreed to get that newsletter. The owner has to confirm it and say how they signed up, and we keep both answers with the import.",
			"/help/importing-contacts",
		],
		[
			ListChecks,
			"Bad addresses stay out",
			"Imports leave out typos like gmial.com, spam traps, throwaway inboxes and domains that can't receive email.",
			"/help/importing-contacts",
		],
		[
			UserCheck,
			"We approve the first campaign",
			"A new account's first campaign waits until a person at MailAsGo has looked at it and let it go out.",
			"/help/sending",
		],
		[
			Timer,
			"New contacts go in steps",
			`${formatNumber(firstSend.emails)} go first, then ${formatPercent(firstSend.nextShare)} more, then the rest, only while bounces and complaints stay low. A new domain's Gmail readers start at ${formatNumber(data.gmailFirstDay)} a day and grow from there.`,
			"/help/warm-up",
		],
		[
			ShieldBan,
			"Bad sends get stopped",
			`A send pauses at ${formatPercent(pause.bounceRate)} hard bounces, or past ${formatPercent(pause.complaintRate)} spam complaints. Past ${formatPercent(block.bounceRate)} or ${formatPercent(block.complaintRate)}, the account is blocked until we look at it.`,
			"/help/deliverability",
		],
		[
			Ban,
			"Left means left",
			"Addresses that bounced, complained or unsubscribed can't be put back by an owner, and neither can known spam traps. Someone who unsubscribed can only come back by signing up again and confirming by email.",
			"/help/contacts",
		],
	];
	return (
		<section id="protection" className="scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-6xl rounded-3xl border border-border/70 bg-card px-5 py-16 sm:px-12 sm:py-20">
				<SectionTitle title="How we keep your emails out of spam">Built in, from the first signup to the last send.</SectionTitle>
				<ul className="mx-auto grid max-w-5xl gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 md:grid-cols-2">
					{items.map(([Icon, title, text, href]) => (
						<li key={title} className="flex flex-col items-start bg-card p-6 sm:p-8">
							<span className="grid size-9 place-items-center rounded-xl bg-foreground/[0.06] ring-1 ring-foreground/10">
								<Icon className="size-4" />
							</span>
							<h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
							<p className="mt-2 mb-4 text-[15px] leading-7 text-pretty text-muted-foreground">{text}</p>
							<Link href={href} aria-label={`Learn more: ${title}`} className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium hover:underline">
								Learn more <ArrowRight className="size-3.5" />
							</Link>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

function FinalCall({ data }) {
	return (
		<section className="px-4 pt-20 pb-28 sm:px-6 lg:px-8">
			<div className="mx-auto flex max-w-3xl flex-col items-center text-center">
				<h2 className="font-display text-5xl leading-[1.02] font-[480] tracking-[-0.035em] text-balance sm:text-6xl">Pay only for what you send</h2>
				<p className="mt-6 max-w-md text-lg text-pretty text-muted-foreground">
					From {data.fromPrice} for {data.fromEmails} emails. No subscription, and credits never expire.
				</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<Button asChild size="lg">
						<Link href="/signin" data-ml-goal="signup_click" data-ml-goal-place="deliverability_end">
							Get started
							<ArrowRight data-icon="inline-end" />
						</Link>
					</Button>
					<Button asChild size="lg" variant="outline">
						<Link href="/#pricing">See pricing</Link>
					</Button>
				</div>
			</div>
		</section>
	);
}
