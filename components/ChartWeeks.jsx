import { formatDate } from "@/lib/format";

// weeks: [{ week, value }], oldest first, value null for a week with too few emails. limits: [{ value, label }], as red
// lines. kind: "line" or "bars".
export default function ChartWeeks({ title, text, total, weeks, min = 0, max, ticks, format, limits = [], kind = "line" }) {
	const top = (value) => 100 - ((Math.min(Math.max(value, min), max) - min) / (max - min)) * 100;
	const left = (index) => ((index + 0.5) / weeks.length) * 100;
	const isLabelled = (index) => (weeks.length - 1 - index) % 3 === 0;
	const path = weeks
		.map(({ value }, index) => {
			if (value === null) return "";
			return `${index === 0 || weeks[index - 1].value === null ? "M" : "L"}${left(index)} ${top(value)}`;
		})
		.join("");

	return (
		<article className="flex h-full flex-col rounded-3xl bg-foreground/[0.035] p-2 ring-1 ring-foreground/[0.06]">
			<header className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3 px-4 pt-4 pb-5 sm:px-6 sm:pt-6">
				<div className="max-w-md min-w-0 grow basis-60">
					<h3 className="text-lg font-semibold tracking-tight">{title}</h3>
					<p className="mt-1 text-[15px] leading-6 text-pretty text-muted-foreground">{text}</p>
				</div>
				<dl>
					<div className="flex flex-col-reverse lg:items-end">
						<dt className="text-xs text-muted-foreground">All time</dt>
						<dd className="text-2xl font-semibold tracking-tight tabular-nums">{total}</dd>
					</div>
				</dl>
			</header>
			<div className="mt-auto rounded-[14px] border border-border/70 bg-card px-4 pt-6 pb-4 sm:px-5">
				<div className="grid grid-cols-[auto_1fr] gap-x-3 text-[11px] text-muted-foreground tabular-nums">
					<div aria-hidden className="relative">
						<span className="invisible">{format(max)}</span>
						{ticks.map((tick) => (
							<span key={tick} className="absolute right-0 -translate-y-1/2 leading-none" style={{ top: `${top(tick)}%` }}>
								{format(tick)}
							</span>
						))}
					</div>
					<div className="relative h-44 sm:h-52">
						{ticks.map((tick) => (
							<span key={tick} aria-hidden className="absolute inset-x-0 border-t border-dashed border-border" style={{ top: `${top(tick)}%` }} />
						))}
						{limits.map(({ value, label }) => (
							<span key={label} className="absolute inset-x-0 border-t border-dashed border-destructive/60" style={{ top: `${top(value)}%` }}>
								<span className="absolute right-0 bottom-1 leading-none text-destructive">{label}</span>
							</span>
						))}
						{kind === "line" && (
							<svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible text-foreground">
								<path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
							</svg>
						)}
						<ul aria-label={`${title}, by week`}>
							{weeks.map(({ week, value }, index) => {
								if (value === null) return null;
								const label = `Week of ${formatDate(week)}: ${format(value)}`;
								const isBar = kind === "bars";
								return (
									<li
										key={week}
										title={label}
										className={
											isBar
												? "absolute bottom-0 min-h-0.5 max-w-14 -translate-x-1/2 rounded-t-[5px] bg-foreground"
												: "absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground ring-2 ring-card"
										}
										style={{ left: `${left(index)}%`, ...(isBar ? { width: `${70 / weeks.length}%`, height: `${100 - top(value)}%` } : { top: `${top(value)}%` }) }}
									>
										<span className="sr-only">{label}</span>
									</li>
								);
							})}
						</ul>
					</div>
					<span />
					<div aria-hidden className="relative mt-3 h-4">
						{weeks.map(({ week }, index) =>
							isLabelled(index) ? (
								<span key={week} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${left(index)}%` }}>
									{formatDate(week).replace(/, \d{4}$/, "")}
								</span>
							) : null
						)}
					</div>
				</div>
			</div>
		</article>
	);
}
