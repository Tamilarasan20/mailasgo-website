import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// The pieces the site's drawings of the product are made of. The names, addresses and numbers in them are made up.

export function Tile({ className, children }) {
	return <div className={cn("tile", className)}>{children}</div>;
}

export function TileIcon({ icon: Icon, isStrong = false, className }) {
	return (
		<span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", isStrong ? "bg-foreground text-background" : "bg-foreground/[0.08]", className)}>
			<Icon className="size-4" />
		</span>
	);
}

export function TileRow({ icon, title, text, end, isStrong, className }) {
	return (
		<Tile className={cn("flex items-center gap-3 p-3 pr-4 text-left", className)}>
			<TileIcon icon={icon} isStrong={isStrong} />
			<span className="min-w-0 flex-1">
				<span className="block truncate text-sm font-medium">{title}</span>
				<span className="block truncate text-[13px] text-muted-foreground">{text}</span>
			</span>
			{end && <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{end}</span>}
		</Tile>
	);
}

// Steps one under the other, joined by a line. steps: [icon, title, text, end]. The first one is what starts it.
export function Flow({ steps, className }) {
	return (
		<ol className={cn("flex flex-col", className)}>
			{steps.map(([icon, title, text, end], index) => (
				<li key={title} className="flex flex-col">
					{index > 0 && <span className="ml-8 h-5 w-px bg-foreground/45" />}
					<TileRow icon={icon} title={title} text={text} end={end} isStrong={index === 0} />
				</li>
			))}
		</ol>
	);
}

export function Done({ children }) {
	return (
		<span className="inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap">
			<span className="grid size-4 place-items-center rounded-full bg-emerald-500 text-white">
				<Check className="size-2.5" strokeWidth={3.5} />
			</span>
			{children}
		</span>
	);
}

// A phone cut off at the bottom of its panel, always light inside: an email on a white page.
export function Phone({ from, time = "8:00", className, children }) {
	return (
		<div className={cn("w-64 rounded-t-[2.5rem] border-x-[7px] border-t-[7px] border-neutral-950 bg-white text-neutral-900 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)]", className)}>
			<div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold">
				<span>{time}</span>
				<span className="h-5 w-18 rounded-full bg-neutral-950" />
				<span className="h-2.5 w-5 rounded-[3px] border border-neutral-900 p-px">
					<span className="block h-full w-3/4 rounded-[1px] bg-neutral-900" />
				</span>
			</div>
			<p className="mt-3 border-b border-neutral-200 pb-2.5 text-center text-xs font-semibold">{from}</p>
			{children}
		</div>
	);
}

export function PhoneEmail({ image, icon: Icon, title, text, button }) {
	return (
		<div className="flex flex-col px-5 pt-4 text-left">
			{/* eslint-disable-next-line @next/next/no-img-element -- a small static picture inside a drawing */}
			{image && <img src={image} alt="" width={960} height={600} loading="lazy" className="mb-4 aspect-[16/10] w-full rounded-xl object-cover" />}
			{Icon && (
				<span className="mx-auto mt-2 mb-4 grid size-12 place-items-center rounded-full bg-neutral-950 text-white">
					<Icon className="size-5" />
				</span>
			)}
			<p className="font-display text-xl leading-tight font-medium tracking-[-0.02em]">{title}</p>
			<p className="mt-2 text-[13px] leading-relaxed text-neutral-600">{text}</p>
			<span className="mt-4 rounded-full bg-neutral-950 py-2.5 text-center text-[13px] font-medium text-white">{button}</span>
		</div>
	);
}
