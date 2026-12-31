"use client";

import { ChevronDown } from "lucide-react";
import { NavigationMenu } from "radix-ui";
import Link from "@/components/LinkSite";
import MenuProducts from "@/components/MenuProducts";
import { LINKS, RESOURCES } from "@/lib/navigation";

const itemClass =
	"flex h-9 items-center gap-1 rounded-full px-3.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:text-foreground";

// The header's links on wide screens. Products and Resources open a panel under their own name, on hover, click or the
// keyboard.
export default function MenuMain() {
	return (
		<NavigationMenu.Root aria-label="Main" delayDuration={80} className="hidden lg:block">
			<NavigationMenu.List className="flex items-center">
				<Panel label="Products">
					<MenuProducts />
				</Panel>
				<Panel label="Resources">
					<ul className="grid w-[36rem] grid-cols-2 gap-1 rounded-3xl bg-popover p-3 text-popover-foreground shadow-[inset_0_0_0_1px_var(--tile-line),0_30px_60px_-20px_rgb(0_0_0/0.45)]">
						{RESOURCES.map((link) => (
							<li key={link.href}>
								<LinkResource {...link} />
							</li>
						))}
					</ul>
				</Panel>
				{LINKS.map(({ href, label }) => (
					<NavigationMenu.Item key={href}>
						<NavigationMenu.Link asChild>
							<Link href={href} className={itemClass}>
								{label}
							</Link>
						</NavigationMenu.Link>
					</NavigationMenu.Item>
				))}
			</NavigationMenu.List>
		</NavigationMenu.Root>
	);
}

function Panel({ label, children }) {
	return (
		<NavigationMenu.Item className="relative">
			<NavigationMenu.Trigger className={`group ${itemClass}`}>
				{label}
				<ChevronDown aria-hidden className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
			</NavigationMenu.Trigger>
			<NavigationMenu.Content className="absolute top-full left-0 animate-menu-in pt-2">{children}</NavigationMenu.Content>
		</NavigationMenu.Item>
	);
}

function LinkResource({ href, label, text, icon: Icon }) {
	return (
		<NavigationMenu.Link asChild>
			<Link href={href} className="flex items-start gap-3 rounded-2xl p-3 outline-none transition-colors hover:bg-foreground/[0.05] focus-visible:bg-foreground/[0.05]">
				<span className="grid size-9 shrink-0 place-items-center rounded-xl bg-foreground/[0.06]">
					<Icon aria-hidden className="size-4" />
				</span>
				<span>
					<span className="block text-sm font-medium">{label}</span>
					<span className="mt-0.5 block text-[13px] text-muted-foreground">{text}</span>
				</span>
			</Link>
		</NavigationMenu.Link>
	);
}
