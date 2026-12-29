"use client";

import { useId, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// The credit packs and monthly plans as SliderPricing shows plans: bars by price, a slider across them, and the picked
// stop's price and button beside them. packs: display-ready values from the billing page, smallest first; a stop with
// `monthly` is a monthly plan, `isCurrent` the one running, with its price for each billing period in `periods` (year
// is null until its Dodo product exists). The Monthly/Yearly switch shows on a plan that can be billed yearly. The
// links aren't <Link>s: a prefetch would start a checkout.
export default function SliderCredits({ packs, initialIndex = 0, freeMonths }) {
	const id = useId();
	const [index, setIndex] = useState(initialIndex);
	const [period, setPeriod] = useState("month");
	const view = (stop) => (stop.periods ? (stop.periods[period] ?? stop.periods.month) : stop);
	const pack = packs[index];
	const shown = view(pack);
	const isYearly = Boolean(pack.periods?.year) && period === "year";
	const lastIndex = packs.length - 1;
	const barWidth = (100 - lastIndex * BAR_GAP) / packs.length;
	const step = barWidth + BAR_GAP;

	return (
		<div className="grid overflow-hidden rounded-3xl bg-card shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_2px_4px_rgb(0_0_0/0.03),0_24px_48px_-24px_rgb(0_0_0/0.16)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] dark:shadow-border">
			<div className="@container flex flex-col p-6 sm:p-9">
				<div className="flex flex-col-reverse items-start gap-8 @sm:flex-row @sm:flex-wrap @sm:items-center @sm:justify-between @sm:gap-4">
					<label htmlFor={`${id}-emails`} className="text-sm font-medium">
						Emails
					</label>
					{pack.periods?.year && (
						<fieldset className="inline-flex items-center gap-1 rounded-xl bg-muted/70 p-1">
							<legend className="sr-only">Plan billing</legend>
							{PERIODS.map(({ value, label }) => (
								<label
									key={value}
									className="flex h-8 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,background-color,box-shadow] duration-150 select-none hover:text-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-border has-focus-visible:ring-3 has-focus-visible:ring-ring/50 dark:has-checked:bg-muted"
								>
									<input
										type="radio"
										name={`${id}-period`}
										value={value}
										checked={period === value}
										onChange={() => setPeriod(value)}
										className="sr-only"
									/>
									{label}
									{value === "year" && (
										<span className="text-xs font-normal text-emerald-600 dark:text-emerald-400">{freeMonths} months free</span>
									)}
								</label>
							))}
						</fieldset>
					)}
				</div>

				<p className="mt-3 font-display text-6xl leading-none font-[440] tracking-[-0.03em] tabular-nums @sm:mt-8 sm:text-7xl">
					{pack.emails}
				</p>
				<p className="mt-3 text-sm text-muted-foreground tabular-nums">
					{pack.monthly ? "Unlimited subscribers" : "Credits never expire · Unlimited subscribers"}
				</p>

				<div className="mt-auto pt-8">
					<div aria-hidden="true" className="relative h-32 sm:h-36">
						{packs.map((stop, stopIndex) => (
							<button
								key={stop.key}
								type="button"
								tabIndex={-1}
								onClick={() => setIndex(stopIndex)}
								style={{ left: `${stopIndex * step}%`, width: `${barWidth}%`, height: `${Math.max(stop.bar, 0.28) * 100}%` }}
								className={cn(
									"absolute bottom-0 flex cursor-pointer justify-center rounded-t-xl pt-2 text-[10px] font-semibold tracking-tight tabular-nums transition-colors duration-200 @2xs:text-[11px] @sm:text-xs @sm:tracking-normal",
									stopIndex === index
										? "bg-foreground text-background"
										: "bg-foreground/[0.07] text-muted-foreground hover:bg-foreground/[0.12]"
								)}
							>
								{stop.periods ? view(stop).price : stop.barLabel}
								{stop.isCurrent && (
									<span className="absolute bottom-full mb-1.5 text-[11px] font-medium text-foreground">Current</span>
								)}
							</button>
						))}
					</div>
					<input
						id={`${id}-emails`}
						type="range"
						min={0}
						max={lastIndex}
						step={1}
						value={index}
						onChange={(event) => setIndex(Number(event.target.value))}
						aria-valuetext={pack.monthly ? `${pack.emails} emails a month for ${pack.price}` : `${pack.emails} emails for ${pack.price}`}
						style={{ "--ratio": index / lastIndex, marginLeft: `calc(${barWidth / 2}% - 0.875rem)`, width: `calc(${100 - barWidth}% + 1.75rem)` }}
						className="slider-plans mt-3"
					/>
					<div className="relative mt-2 h-8">
						{packs.map((stop, stopIndex) => (
							<button
								key={stop.key}
								type="button"
								tabIndex={-1}
								aria-label={`${stop.emails} emails`}
								onClick={() => setIndex(stopIndex)}
								style={{ left: `${barWidth / 2 + stopIndex * step}%` }}
								className={cn(
									"absolute top-0 flex h-8 -translate-x-1/2 cursor-pointer items-center rounded-md px-1.5 text-xs font-medium tabular-nums transition-colors duration-150",
									stopIndex === index ? "text-foreground" : "text-muted-foreground hover:text-foreground"
								)}
							>
								{stop.emailsShort}
							</button>
						))}
					</div>
				</div>
			</div>

			<div className="flex flex-col border-t border-border/70 bg-muted/40 p-6 sm:p-9 lg:border-t-0 lg:border-l">
				<div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
					<p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
						{pack.monthly ? "Monthly plan" : "One-time top-up"}
						{pack.isCurrent && (
							<span className="rounded-full bg-foreground px-2 py-0.5 text-[11px] whitespace-nowrap text-background">
								Current plan
							</span>
						)}
					</p>
					<p className="rounded-full bg-foreground/[0.06] px-2.5 py-0.5 text-xs whitespace-nowrap text-muted-foreground tabular-nums">
						{shown.perThousand} per 1,000 emails
					</p>
				</div>
				<p className="mt-3 flex items-baseline gap-1.5 tabular-nums">
					<span className="text-5xl font-semibold tracking-tight">{shown.price}</span>
					{pack.monthly && <span className="text-muted-foreground">/{isYearly ? "year" : "month"}</span>}
				</p>
				<p className="mt-1.5 h-5 text-sm text-muted-foreground tabular-nums">{getPriceNote(pack, shown, isYearly)}</p>
				<div className="mt-6 border-t border-border/70 pt-6">
					<p className="text-xs font-medium text-muted-foreground">Everything included</p>
					<ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
						{INCLUDED.map((label) => (
							<li key={label} className="flex items-center gap-2">
								<Check className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={2.5} />
								{label}
							</li>
						))}
					</ul>
				</div>
				<div className="mt-auto pt-8">
					<Button asChild size="lg" className="h-11 w-full text-[15px]">
						<a href={shown.href} rel="nofollow" data-ml-goal="pricing_cta" data-ml-goal-plan={pack.key}>
							{getButtonLabel(pack, shown)}
							<ArrowRight data-icon="inline-end" />
						</a>
					</Button>
				</div>
			</div>
		</div>
	);
}

function getButtonLabel(pack, shown) {
	if (!pack.monthly) return "Buy credits";
	if (shown.href.endsWith("/manage")) return pack.isCurrent ? "Manage plan" : "Change plan";
	return "Subscribe";
}

function getPriceNote(pack, shown, isYearly) {
	if (!pack.monthly) return "Paid once, no subscription";
	if (isYearly) return `${shown.monthly} a month, billed yearly`;
	return "Billed monthly";
}

const PERIODS = [
	{ value: "month", label: "Monthly" },
	{ value: "year", label: "Yearly" },
];

// In % of the width, as in SliderPricing: the range input spans from the first bar's center to the last one's.
const BAR_GAP = 4;

const INCLUDED = [
	"Campaigns",
	"Scheduling",
	"Automations",
	"Segments",
	"Website",
	"Your own domain",
	"Signup forms",
	"Welcome emails",
	"Imports",
	"Stats",
	"AI agents and API",
	"No subscriber limit",
];
