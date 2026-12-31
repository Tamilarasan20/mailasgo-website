"use client";

import { ChevronDown } from "lucide-react";
import { NavigationMenu } from "radix-ui";
import Link from "@/components/LinkSite";
import { LINKS, MENUS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const itemClass =
	"flex h-9 items-center gap-1 rounded-full px-3.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:text-foreground";

// The header's links on wide screens. Products and Resources open a panel on hover, click or the keyboard: Products has a
// column for each group and starts under the first link, Resources opens under its own name.
export default function MenuMain() {
	return (
		<NavigationMenu.Root aria-label="Main" delayDuration={80} className="hidden lg:block">
			<NavigationMenu.List className="flex items-center">
				{MENUS.map(({ label, groups }) => {
					const isGrouped = groups.length > 1;
					return (
						<NavigationMenu.Item key={label} className={isGrouped ? undefined : "relative"}>
							<NavigationMenu.Trigger className={`group ${itemClass}`}>
								{label}
								<ChevronDown aria-hidden className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
							</NavigationMenu.Trigger>
							<NavigationMenu.Content className="absolute top-full left-0 animate-menu-in pt-2">
								<div
									className={cn(
										"rounded-3xl bg-popover p-3 text-popover-foreground shadow-[inset_0_0_0_1px_var(--tile-line),0_30px_60px_-20px_rgb(0_0_0/0.45)]",
										isGrouped ? "grid w-[51rem] grid-cols-4 gap-1" : "w-[36rem]"
									)}
								>
									{groups.map(({ title, links }) => (
										<div key={title ?? label}>
											{title && <p className="px-3 pt-2 pb-1.5 text-[13px] text-muted-foreground">{title}</p>}
											<ul aria-label={title} className={cn("grid gap-1", !isGrouped && "grid-cols-2")}>
												{links.map((link) => (
													<li key={link.href}>
														<LinkMenu {...link} isCompact={isGrouped} />
													</li>
												))}
											</ul>
										</div>
									))}
								</div>
							</NavigationMenu.Content>
						</NavigationMenu.Item>
					);
				})}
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

function LinkMenu({ href, label, text, icon: Icon, isCompact }) {
	return (
		<NavigationMenu.Link asChild>
			<Link href={href} className="flex items-start gap-3 rounded-2xl p-3 outline-none transition-colors hover:bg-foreground/[0.05] focus-visible:bg-foreground/[0.05]">
				<span className={cn("grid shrink-0 place-items-center", isCompact ? "h-5" : "size-9 rounded-xl bg-foreground/[0.06]")}>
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
