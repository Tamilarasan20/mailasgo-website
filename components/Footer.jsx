import ButtonThemeToggle from "@/components/ButtonThemeToggle";
import { ButtonCookieChoice } from "@/components/CookieChoice";
import FormNews from "@/components/FormNews";
import Link from "@/components/LinkSite";
import LogoWordmark from "@/components/LogoWordmark";
import { COMPANY } from "@/lib/legal";
import { getNews } from "@/lib/newsletter";
import { SOURCE_URL } from "@/lib/urls";

const COLUMNS = [
	{
		title: "Product",
		links: [
			{ href: "/#features", label: "Features" },
			{ href: "/#pricing", label: "Pricing" },
			{ href: "/#agents", label: "AI agents" },
			{ href: "/compare", label: "Compare" },
			{ href: "/open", label: "Deliverability" },
			{ href: "/#faq", label: "Questions" },
		],
	},
	{
		title: "Resources",
		links: [
			{ href: "/help", label: "Help" },
			{ href: "/docs", label: "API and MCP" },
			{ href: "/docs/mcp", label: "MCP server" },
			{ href: SOURCE_URL, label: "Source code" },
		],
	},
	{
		title: "Company",
		links: [
			{ href: "mailto:hello@mailasgo.com", label: "hello@mailasgo.com" },
			{ href: "/privacy", label: "Privacy" },
			{ href: "/terms", label: "Terms" },
		],
	},
];

const linkClass = "text-foreground/80 transition-colors hover:text-foreground";

export default function Footer() {
	const news = getNews();
	return (
		<footer className="border-t border-border/60">
			<div className="mx-auto max-w-(--site-width) px-4 pt-12 pb-8 sm:px-6 lg:px-8">
				{news && <FormNews news={news} />}
				<div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
					<div className="flex flex-col items-start gap-4">
						<LogoWordmark href="/" className="-ml-1 rounded-lg px-1 py-1" />
						<p className="max-w-xs text-sm text-pretty text-muted-foreground">Pay-as-you-go newsletters. Credits never expire, and every subscriber is free.</p>
					</div>
					<nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-8 sm:grid-cols-3">
						{COLUMNS.map(({ title, links }) => (
							<div key={title} className="flex flex-col gap-3">
								<p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">{title}</p>
								<ul className="flex flex-col gap-2 text-sm">
									{links.map(({ href, label }) => (
										<li key={href}>
											{href.startsWith("/") ? (
												<Link href={href} className={linkClass}>
													{label}
												</Link>
											) : (
												<a href={href} className={linkClass}>
													{label}
												</a>
											)}
										</li>
									))}
								</ul>
							</div>
						))}
					</nav>
				</div>
				<div className="mt-12 flex items-center justify-between gap-6 border-t border-border/60 pt-6">
					<address className="text-sm text-pretty text-muted-foreground not-italic">
						{COMPANY.name}, {COMPANY.address}
					</address>
					<div className="flex shrink-0 items-center gap-1">
						<ButtonCookieChoice />
						<ButtonThemeToggle />
					</div>
				</div>
			</div>
		</footer>
	);
}
