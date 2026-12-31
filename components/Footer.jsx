import ButtonThemeToggle from "@/components/ButtonThemeToggle";
import { ButtonCookieChoice } from "@/components/CookieChoice";
import FormNews from "@/components/FormNews";
import Link from "@/components/LinkSite";
import LogoWordmark from "@/components/LogoWordmark";
import { COMPANY } from "@/lib/legal";
import { PRODUCT_PAGES } from "@/lib/navigation";
import { getNews } from "@/lib/newsletter";
import { SOURCE_URL } from "@/lib/urls";

const COLUMNS = [
	{ title: "Products", links: [...PRODUCT_PAGES, { href: "/pricing", label: "Pricing" }] },
	{
		title: "Developers",
		links: [
			{ href: "/docs", label: "API docs" },
			{ href: "/docs/api", label: "API reference" },
			{ href: "/docs/mcp", label: "MCP server" },
			{ href: "/docs/webhooks", label: "Webhooks" },
			{ href: SOURCE_URL, label: "Source code" },
		],
	},
	{
		title: "Resources",
		links: [
			{ href: "/help", label: "Help" },
			{ href: "/compare", label: "Compare" },
			{ href: "/#faq", label: "Questions" },
			{ href: "/llms.txt", label: "llms.txt" },
		],
	},
	{
		title: "Company",
		links: [
			{ href: "/about", label: "About" },
			{ href: "mailto:hello@mailasgo.com", label: "hello@mailasgo.com" },
			{ href: "/privacy", label: "Privacy" },
			{ href: "/terms", label: "Terms" },
		],
	},
];

const linkClass = "inline-block py-1.5 text-muted-foreground transition-colors hover:text-foreground";

export default function Footer() {
	const news = getNews();
	return (
		<footer className="border-t border-border bg-panel/60">
			<div className="wrap pt-14 pb-8">
				{news && <FormNews news={news} />}
				<div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]">
					<div className="flex flex-col items-start gap-4">
						<LogoWordmark href="/" className="-ml-1 rounded-lg px-1 py-1" />
						<p className="max-w-60 text-sm text-pretty text-muted-foreground">Newsletters priced by the emails you send. Every subscriber is free.</p>
					</div>
					<nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
						{COLUMNS.map(({ title, links }) => (
							<div key={title}>
								<p className="text-sm font-medium">{title}</p>
								<ul className="mt-2 flex flex-col text-sm">
									{links.map(({ href, label }) => (
										<li key={href}>
											{href.startsWith("/") && href !== "/llms.txt" ? (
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
				<div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-6">
					<address className="min-w-0 flex-1 basis-64 text-sm text-pretty text-muted-foreground not-italic">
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
