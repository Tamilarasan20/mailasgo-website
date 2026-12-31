"use client";

import { useRef } from "react";
import { Menu } from "lucide-react";
import Link from "@/components/LinkSite";
import { Button } from "@/components/ui/button";
import { MENUS } from "@/lib/navigation";

const GROUPS = MENUS.flatMap(({ label, groups }) => groups.map(({ title, links }) => ({ title: title ?? label, links })));

// The header's links on phones and tablets. A link closes the menu itself: one to a part of the same page loads nothing.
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
				{GROUPS.map(({ title, links }) => (
					<div key={title} className="mt-3 border-t border-border pt-4">
						<p className="px-3 text-sm text-muted-foreground">{title}</p>
						<ul className="mt-1 grid grid-cols-2">
							{links.map(({ href, label: name, icon: Icon }) => (
								<li key={href}>
									<Link href={href} onClick={close} className="flex min-h-12 items-center gap-2.5 rounded-xl px-3 text-[15px] leading-tight font-medium transition-colors hover:bg-foreground/[0.05]">
										<Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
										{name}
									</Link>
								</li>
							))}
						</ul>
					</div>
				))}
				<Button asChild variant="outline" size="lg" className="mt-4 w-full">
					<Link href="/signin">Sign in</Link>
				</Button>
			</nav>
		</>
	);
}
