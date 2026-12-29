import Link from "@/components/LinkSite";
import LogoWordmark from "@/components/LogoWordmark";
import MenuMobile from "@/components/MenuMobile";
import { Button } from "@/components/ui/button";

const LINKS = [
	{ href: "/#pricing", label: "Pricing" },
	{ href: "/help", label: "Help" },
	{ href: "/docs", label: "API" },
	{ href: "/signin", label: "Sign in" },
];

export default function Header() {
	return (
		<header className="sticky top-0 z-30 border-b border-border/60 bg-site/80 backdrop-blur-md">
			<div className="mx-auto flex h-14 max-w-(--site-width) items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
				<LogoWordmark href="/" className="-ml-1 rounded-lg px-1 py-1" />
				<nav aria-label="Main" className="flex items-center gap-1">
					<span className="hidden items-center gap-1 sm:flex">
						{LINKS.map(({ href, label }) => (
							<Button key={href} asChild variant="ghost" size="sm" className="text-muted-foreground">
								<Link href={href}>{label}</Link>
							</Button>
						))}
					</span>
					<Button asChild size="sm" className="ml-1.5">
						<Link href="/signin" data-ml-goal="signup_click" data-ml-goal-place="header">
							Get started
						</Link>
					</Button>
					<MenuMobile links={LINKS} />
				</nav>
			</div>
		</header>
	);
}
