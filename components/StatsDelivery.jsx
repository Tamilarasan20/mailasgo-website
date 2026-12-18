import Link from "next/link";
import { formatCompact, formatDeliveryRate, formatNumber, formatPercent, formatSmallPercent } from "@/lib/format";

// The landing page's strip: MailAsGo's own numbers once there are enough to publish, and until then the limits every send
// is held to.
export default function StatsDelivery({ data }) {
	const { stats, limits, firstSend } = data;
	const items = stats
		? [
				[formatDeliveryRate(stats.deliveryRate), "Delivery rate"],
				[formatSmallPercent(stats.complaintRate), "Spam complaints"],
				[formatCompact(stats.delivered), "Emails delivered", formatNumber(stats.delivered)],
			]
		: [
				[formatPercent(limits.pause.bounceRate), "Bounces that pause a send"],
				[formatPercent(limits.pause.complaintRate), "Spam complaints that pause it"],
				[formatNumber(firstSend.emails), "New contacts tested first"],
			];

	return (
		<section aria-label="Deliverability" className="px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
			<dl className="mx-auto grid max-w-4xl grid-cols-3 rounded-3xl border border-border/70 bg-card py-7 sm:py-10">
				{items.map(([value, label, title]) => (
					<div key={label} className="flex flex-col items-center gap-2 border-border/70 px-2 text-center not-first:border-l sm:gap-3 sm:px-4">
						<dt className="text-xs text-balance text-muted-foreground sm:text-[15px]">{label}</dt>
						<dd title={title} className="order-first font-display text-[1.75rem] leading-none font-[440] tracking-[-0.04em] tabular-nums sm:text-5xl lg:text-6xl">
							{value}
						</dd>
					</div>
				))}
			</dl>
			<p className="mt-4 text-center text-sm text-pretty text-muted-foreground">
				{stats ? "All time, updated every hour." : "Every send is checked as it goes out."}{" "}
				<Link href="/open" className="font-medium whitespace-nowrap text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
					{stats ? "See all the numbers" : "How we keep emails out of spam"}
				</Link>
			</p>
		</section>
	);
}
