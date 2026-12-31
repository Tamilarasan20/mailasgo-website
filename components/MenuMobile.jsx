"use client";

import { useRef } from "react";
import { ChevronDown, Menu } from "lucide-react";
import Link from "@/components/LinkSite";
import { Button } from "@/components/ui/button";
import { PRODUCTS, RESOURCES } from "@/lib/navigation";
import { cn } from "@/lib/utils";

// The header's links on phones and tablets. A product opens to its parts, one at a time. A link closes the menu itself: one to a part of the same page loads nothing.
export default function MenuMobile() {
	const ref = useRef(null);
	const close = () => ref.current.hidePopover();
	return (
		<>
			<Button variant="ghost" size="icon" popoverTarget="site-menu" aria-label="Menu" className="size-11 lg:hidden">
				<Menu className="size-5" />
			</Button>
			<nav
				ref={ref}
				id="site-menu"
				popover="auto"
				aria-label="Menu"
				className="inset-x-3 top-16 bottom-auto m-0 max-h-[calc(100dvh-5rem)] w-auto overflow-y-auto rounded-3xl bg-popover p-4 text-popover-foreground shadow-[inset_0_0_0_1px_var(--tile-line),0_30px_60px_-20px_rgb(0_0_0/0.5)] lg:hidden"
			>
				<Link href="/pricing" onClick={close} className="flex h-12 items-center rounded-xl px-3 text-lg font-medium">
					Pricing
				</Link>
				<p className={titleClass}>Products</p>
				{PRODUCTS.flat().map((product) => (
					<Product key={product.label} {...product} onPick={close} />
				))}
				<p className={titleClass}>Resources</p>
				<LinkList links={RESOURCES} onPick={close} />
				<Button asChild variant="outline" size="lg" className="mt-4 w-full">
					<Link href="/signin">Sign in</Link>
				</Button>
			</nav>
		</>
	);
}

const titleClass = "mt-3 mb-1 border-t border-border px-3 pt-4 text-sm text-muted-foreground";

const rowClass = "flex h-12 items-center gap-3 rounded-xl px-3 font-medium";

function Product({ href, label, icon: Icon, color, groups, onPick }) {
	const name = (
		<>
			<Icon aria-hidden className={cn("size-4.5 shrink-0", color)} />
			{label}
		</>
	);
	if (!href)
		return (
			<p className={cn(rowClass, "text-muted-foreground")}>
				{name}
				<span className="ml-auto rounded-full bg-foreground/[0.06] px-2 py-0.5 text-xs">Soon</span>
			</p>
		);
	if (!groups)
		return (
			<Link href={href} onClick={onPick} className={rowClass}>
				{name}
			</Link>
		);
	return (
		<details name="site-menu-product" className="group">
			<summary className={cn(rowClass, "cursor-pointer list-none [&::-webkit-details-marker]:hidden")}>
				{name}
				<ChevronDown aria-hidden className="ml-auto size-4 text-muted-foreground transition-transform group-open:rotate-180" />
			</summary>
			<LinkList links={[{ href, label: "Overview", icon: Icon }, ...groups.flatMap(({ links }) => links)]} onPick={onPick} className="mb-2 rounded-2xl bg-foreground/[0.04] p-1" />
		</details>
	);
}

function LinkList({ links, onPick, className }) {
	return (
		<ul className={cn("grid grid-cols-2", className)}>
			{links.map(({ href, label, icon: Icon }) => (
				<li key={href}>
					<Link href={href} onClick={onPick} className="flex min-h-12 items-center gap-2.5 rounded-xl px-3 text-[15px] leading-tight font-medium transition-colors hover:bg-foreground/[0.05]">
						<Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
						{label}
					</Link>
				</li>
			))}
		</ul>
	);
}
