import ButtonThemeToggle from "@/components/ButtonThemeToggle";
import Link from "@/components/LinkSite";
import LogoWordmark from "@/components/LogoWordmark";
import MenuMain from "@/components/MenuMain";
import MenuMobile from "@/components/MenuMobile";
import { Button } from "@/components/ui/button";

export default function Header() {
	return (
		<header className="sticky top-0 z-30 bg-site/80 backdrop-blur-xl">
			<div className="wrap flex h-16 items-center justify-between gap-3">
				<div className="flex items-center gap-4">
					<LogoWordmark href="/" className="-ml-1 rounded-lg px-1 py-1" />
					<MenuMain />
				</div>
				<div className="flex items-center gap-1.5">
					<ButtonThemeToggle />
					<Button asChild variant="outline" className="hidden sm:inline-flex">
						<Link href="/signin">Sign in</Link>
					</Button>
					<Button asChild>
						<Link href="/signin" data-ml-goal="signup_click" data-ml-goal-place="header">
							Get started
						</Link>
					</Button>
					<MenuMobile />
				</div>
			</div>
		</header>
	);
}
