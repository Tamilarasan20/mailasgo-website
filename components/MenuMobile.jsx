"use client";

import { useRef } from "react";
import { Menu } from "lucide-react";
import Link from "@/components/LinkSite";
import { Button } from "@/components/ui/button";

// The header's links on phones. A link closes the menu itself: one to a part of the same page loads nothing.
export default function MenuMobile({ links }) {
	const ref = useRef(null);
	return (
		<>
			<Button variant="ghost" size="icon-sm" popoverTarget="site-menu" aria-label="Menu" className="sm:hidden">
				<Menu />
			</Button>
			<div
				ref={ref}
				id="site-menu"
				popover="auto"
				className="inset-x-3 top-16 bottom-auto m-0 w-auto rounded-2xl bg-popover p-2 text-popover-foreground shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_16px_40px_-12px_rgb(0_0_0/0.3)] sm:hidden dark:shadow-border"
			>
				<ul className="flex flex-col">
					{links.map(({ href, label }) => (
						<li key={href}>
							<Link href={href} onClick={() => ref.current.hidePopover()} className="flex h-11 items-center rounded-lg px-3 text-[15px] font-medium transition-colors hover:bg-muted">
								{label}
							</Link>
						</li>
					))}
				</ul>
			</div>
		</>
	);
}
