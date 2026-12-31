import { LinkMore } from "@/components/Feature";
import { formatCompact, formatDeliveryRate, formatNumber, formatPercent, formatSmallPercent } from "@/lib/format";

// The home page's row of big numbers: MailAsGo's own delivery once there is enough to publish, and until then the limits
// every send is held to.
export default function StatsDelivery({ data }) {
	const { stats, limits, firstSend } = data;
	const items = stats
		? [
				[formatDeliveryRate(stats.deliveryRate), "Delivery rate"],
				[formatSmallPercent(stats.complaintRate), "Spam complaints"],
				[formatCompact(stats.delivered), "Emails delivered", formatNumber(stats.delivered)],
				["No cap", "On contacts, with any pack"],
			]
		: [
				[formatPercent(limits.pause.bounceRate), "Bounces that pause a send"],
				[formatPercent(limits.pause.complaintRate), "Spam complaints that pause it"],
				[formatNumber(firstSend.emails), "First step to a new list"],
				["No cap", "On contacts, with any pack"],
			];

	return (
		<section aria-labelledby="delivery-title" className="wrap py-16 sm:py-24">
			<h2 id="delivery-title" className="display-2">
				Built to land <span className="text-muted-foreground">in the inbox.</span>
			</h2>
			<dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-14 lg:grid-cols-4">
				{items.map(([value, label, title]) => (
					<div key={label} className="flex flex-col gap-3">
						<dt className="text-[15px] text-muted-foreground">{label}</dt>
						<dd title={title} className="order-first font-display text-5xl leading-none font-[450] tracking-[-0.045em] whitespace-nowrap tabular-nums sm:text-7xl">
							{value}
						</dd>
					</div>
				))}
			</dl>
			<div className="mt-8">
				<LinkMore href="/open">{stats ? "See all the numbers" : "How we keep emails out of spam"}</LinkMore>
			</div>
		</section>
	);
}
