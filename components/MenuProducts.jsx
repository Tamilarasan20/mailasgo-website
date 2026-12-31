"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { NavigationMenu } from "radix-ui";
import Link from "@/components/LinkSite";
import { PRODUCTS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

// Long enough to cross the rows between a product and its parts without switching to another one.
const SWITCH_MS = 90;

const rowClass = "flex items-center rounded-xl text-sm font-medium outline-none transition-colors hover:bg-foreground/[0.06] focus-visible:bg-foreground/[0.06]";

// The Products panel: the products on the left, the parts of the one pointed at or focused on the right. Each product's
// parts come right after it in the page, so Tab and the arrow keys go through them in that order.
export default function MenuProducts() {
	const [active, setActive] = useState(PRODUCTS[0][0].href);
	const timer = useRef(null);
	const stop = () => clearTimeout(timer.current);
	useEffect(() => stop, []);

	const show = (href) => {
		stop();
		setActive(href);
	};
	const showSoon = (event, href) => {
		if (event.pointerType !== "mouse") return;
		stop();
		timer.current = setTimeout(setActive, SWITCH_MS, href);
	};
	// A finger can't point: its first tap on a product shows the parts, the next one opens the page.
	const tap = (event, href) => {
		if (event.nativeEvent.pointerType !== "touch" || href === active) return;
		event.preventDefault();
		show(href);
	};

	return (
		<div className="relative w-[34rem] rounded-3xl bg-popover p-2.5 text-popover-foreground shadow-[inset_0_0_0_1px_var(--tile-line),0_30px_60px_-20px_rgb(0_0_0/0.45)]">
			<ul className="w-60">
				{PRODUCTS.map((products, index) => (
					<Fragment key={products[0].label}>
						{index > 0 && <li aria-hidden className="mx-2 my-2 h-px bg-border" />}
						{products.map((product) => (
							<li key={product.label}>{renderProduct(product)}</li>
						))}
					</Fragment>
				))}
			</ul>
		</div>
	);

	function renderProduct(product) {
		const { href, label, icon, groups } = product;
		const row = cn(rowClass, "h-11 gap-3 px-2");
		if (!href)
			return (
				<span className="flex h-11 items-center gap-3 px-2 text-sm font-medium text-muted-foreground">
					<Tile {...product} />
					{label}
					<span className="mr-1 ml-auto rounded-full bg-foreground/[0.06] px-2 py-0.5 text-xs">Soon</span>
				</span>
			);
		if (!groups)
			return (
				<NavigationMenu.Link asChild>
					<Link href={href} className={row}>
						<Tile {...product} />
						{label}
					</Link>
				</NavigationMenu.Link>
			);
		const isActive = href === active;
		return (
			<>
				<NavigationMenu.Link asChild>
					<Link
						href={href}
						onPointerEnter={(event) => showSoon(event, href)}
						onPointerLeave={stop}
						onFocus={() => show(href)}
						onClick={(event) => tap(event, href)}
						className={cn(row, isActive && "bg-foreground/[0.06]")}
					>
						<Tile {...product} />
						{label}
						<ChevronRight aria-hidden className="mr-1 ml-auto size-4 text-muted-foreground" />
					</Link>
				</NavigationMenu.Link>
				<div hidden={!isActive} onPointerEnter={stop} className="absolute inset-y-2.5 right-2.5 left-[16.25rem] border-l border-border pl-2.5">
					<LinkPart href={href} label={`${label} overview`} icon={icon} />
					{groups.map(({ title, links }) => (
						<div key={title}>
							<p className="px-3 pt-3 pb-1 text-[13px] text-muted-foreground">{title}</p>
							<ul aria-label={`${label}: ${title}`}>
								{links.map((link) => (
									<li key={link.href}>
										<LinkPart {...link} />
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</>
		);
	}
}

function Tile({ icon: Icon, color = "text-muted-foreground" }) {
	return (
		<span className="grid size-8 shrink-0 place-items-center rounded-[0.625rem] bg-background shadow-[inset_0_0_0_1px_var(--tile-line)]">
			<Icon aria-hidden className={cn("size-4", color)} />
		</span>
	);
}

function LinkPart({ href, label, icon: Icon }) {
	return (
		<NavigationMenu.Link asChild>
			<Link href={href} className={cn(rowClass, "h-10 gap-3 px-3")}>
				<Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
				{label}
			</Link>
		</NavigationMenu.Link>
	);
}
