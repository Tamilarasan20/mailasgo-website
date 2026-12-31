import { ChevronRight } from "lucide-react";
import Link from "@/components/LinkSite";
import Sky from "@/components/Sky";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
	return (
		<main className="wrap py-10 sm:py-16">
			<Sky tone="day" className="flex flex-col items-center px-6 py-24 text-center sm:py-36">
				<h1 className="display-1">This page isn&apos;t here</h1>
				<p className="mt-5 text-lg text-foreground/80">It may have moved.</p>
				<div className="mt-8 flex flex-wrap justify-center gap-2.5">
					<Button asChild size="lg">
						<Link href="/">
							Go home
							<ChevronRight data-icon="inline-end" />
						</Link>
					</Button>
					<Button asChild size="lg" variant="outline">
						<Link href="/help">Get help</Link>
					</Button>
				</div>
			</Sky>
		</main>
	);
}
