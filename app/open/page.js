import Link from "@/components/LinkSite";
import { BadgeCheck, Ban, ChevronRight, FileCheck, ListChecks, MailCheck, ShieldBan, Timer, UserCheck } from "lucide-react";
import CallToAction from "@/components/CallToAction";
import ChartWeeks from "@/components/ChartWeeks";
import SectionTitle from "@/components/SectionTitle";
import Sky from "@/components/Sky";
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
			<CallToAction data={data} place="deliverability_end" />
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
		<section className="wrap pt-12 pb-16 sm:pt-20 sm:pb-24">
			<h1 className="display-1 max-w-4xl text-balance">
				{stats ? "Our delivery numbers, " : "Built to land "}
				<span className="text-muted-foreground">{stats ? "in the open" : "in the inbox"}</span>
			</h1>
			<p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground sm:text-xl">
				{stats
					? "How many of the emails we send arrive, bounce or get marked as spam. Good weeks and bad ones."
					: "Every send is checked before it goes out and while it goes out. These are the limits it's held to."}
			</p>
			<Sky tone="day" className="mt-10 sm:mt-14">
				<dl className="grid gap-3 p-4 sm:p-10 md:grid-cols-3">
					{items.map(([value, label, text]) => (
						<div key={label} className="tile flex flex-col rounded-3xl p-6 sm:p-7">
							<dt className="text-lg font-medium">{label}</dt>
							<dd className="order-first mb-6 font-display text-6xl leading-none font-[450] tracking-[-0.045em] tabular-nums">{value}</dd>
							<dd className="mt-1.5 text-[15px] text-pretty text-muted-foreground">{text}</dd>
						</div>
					))}
				</dl>
			</Sky>
			<p className="mt-4 text-sm text-pretty text-muted-foreground">
				{stats ? (
					<>
						All time, since {formatDate(stats.since)}.{" "}
						<Link href="#count" className="font-medium whitespace-nowrap text-foreground underline underline-offset-4">
							How we count
						</Link>
					</>
				) : (
					"MailAsGo is new. Our own delivery, bounce and spam rates will show here, live."
				)}
			</p>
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
		<section id="weeks" className="wrap scroll-mt-20 py-16 sm:py-24">
			<SectionTitle title="Week by week" />
			<div className="grid gap-4 lg:grid-cols-2">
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
		<section id="count" className="wrap scroll-mt-20 pb-20">
			<div className="max-w-3xl text-[15px] leading-7 text-pretty text-muted-foreground">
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
		<section id="protection" className="wrap scroll-mt-20 py-16 sm:py-24">
			<h2 className="display-2">
				Eight checks <span className="text-muted-foreground">between you and spam.</span>
			</h2>
			<ul className="mt-10 grid gap-x-16 sm:mt-14 md:grid-cols-2">
				{items.map(([Icon, title, text, href]) => (
					<li key={title} className="flex gap-5 border-t border-border py-7">
						<span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-2xl bg-panel">
							<Icon className="size-5" />
						</span>
						<div>
							<h3 className="text-lg font-medium">{title}</h3>
							<p className="mt-1.5 text-[15px] leading-relaxed text-pretty text-muted-foreground">{text}</p>
							<Link href={href} aria-label={`Learn more: ${title}`} className="mt-1 inline-flex items-center gap-1 py-2 text-[15px] font-medium">
								Learn more <ChevronRight className="size-4" />
							</Link>
						</div>
					</li>
				))}
			</ul>
		</section>
	);
}
