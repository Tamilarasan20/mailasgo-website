import { ChevronRight } from "lucide-react";
import Link from "@/components/LinkSite";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// What the pages about one part of the product share: the top of the page, a row of text beside a picture, and small cards.

export function StartButtons({ place, second, className }) {
	return (
		<div className={cn("flex flex-wrap gap-2.5", className)}>
			<Button asChild size="lg">
				<Link href="/signin" data-ml-goal="signup_click" data-ml-goal-place={place}>
					Get started
					<ChevronRight data-icon="inline-end" />
				</Link>
			</Button>
			{second && (
				<Button asChild size="lg" variant="outline">
					<Link href={second[0]}>{second[1]}</Link>
				</Button>
			)}
		</div>
	);
}

export function LinkMore({ href, children }) {
	return (
		<Link href={href} className="group inline-flex items-center gap-1 py-2 text-[15px] font-medium">
			{children}
			<ChevronRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
		</Link>
	);
}

export function FeatureHero({ title, text, place, second, children }) {
	return (
		<section className="wrap grid items-center gap-10 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:grid-cols-2 lg:gap-14">
			<div>
				<h1 className="display-1">{title}</h1>
				<p className="mt-6 max-w-md text-lg text-muted-foreground sm:text-xl">{text}</p>
				<StartButtons place={place} second={second} className="mt-8" />
			</div>
			<div aria-hidden className="min-w-0">
				{children}
			</div>
		</section>
	);
}

// points: [icon, words]. `flip` puts the picture on the left.
export function FeatureRow({ id, title, soft, text, points, more, flip = false, children }) {
	return (
		<section id={id} className="wrap grid scroll-mt-20 items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
			<div className={flip ? "lg:order-last" : undefined}>
				<h2 className="display-2">
					{title}
					{soft && <span className="text-muted-foreground"> {soft}</span>}
				</h2>
				{text && <p className="mt-4 max-w-md text-lg text-muted-foreground">{text}</p>}
				{points && (
					<ul className="mt-7 flex flex-col gap-3.5 text-[17px]">
						{points.map(([Icon, label]) => (
							<li key={label} className="flex items-start gap-3">
								<Icon aria-hidden className="mt-1 size-4 shrink-0 text-muted-foreground" />
								{label}
							</li>
						))}
					</ul>
				)}
				{more && (
					<div className="mt-6">
						<LinkMore href={more[0]}>{more[1]}</LinkMore>
					</div>
				)}
			</div>
			<div aria-hidden className="min-w-0">
				{children}
			</div>
		</section>
	);
}

// A quiet card: a small gray drawing, a title and one line. items: [drawing, title, text, href].
export function QuietCards({ items, className }) {
	return (
		<ul className={cn("grid gap-3 sm:grid-cols-2", items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4", className)}>
			{items.map(([drawing, title, text, href]) => (
				<li key={title} className="flex flex-col rounded-3xl bg-panel p-6">
					<div aria-hidden className="grid h-28 place-items-center sm:h-36">
						{drawing}
					</div>
					<h3 className="mt-5 text-lg font-medium">{title}</h3>
					<p className="mt-1.5 text-[15px] text-muted-foreground">{text}</p>
					{href && (
						<Link href={href} aria-label={`Learn more: ${title}`} className="mt-auto inline-flex items-center gap-1 pt-4 text-[15px] font-medium">
							Learn more <ChevronRight className="size-4" />
						</Link>
					)}
				</li>
			))}
		</ul>
	);
}
