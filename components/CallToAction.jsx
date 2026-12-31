import { CalendarX, ChevronRight, Globe, Infinity as InfinityIcon, Mail, Users, Workflow } from "lucide-react";
import Link from "@/components/LinkSite";
import Sky from "@/components/Sky";
import { Tile } from "@/components/Tiles";
import { Button } from "@/components/ui/button";

// The end of every page: the smallest plan or pack, ready to buy. place: where the click came from, for the numbers.
export default function CallToAction({ data, place, title = "Pay for emails, not for people." }) {
	const plan = data.monthlyFrom;
	const included = [
		[Mail, plan ? `${plan.emails} emails a month` : `${data.fromEmails} emails`],
		[Users, "Unlimited contacts"],
		[Workflow, "Automations and AI agents"],
		[Globe, "Your own newsletter website"],
		plan ? [CalendarX, "Cancel any time"] : [InfinityIcon, "Credits never expire"],
	];
	return (
		<section className="wrap pt-10 pb-20 sm:pb-28">
			<Sky tone="day" className="grid items-center gap-10 px-6 py-12 sm:p-16 lg:grid-cols-2 lg:px-24">
				<h2 className="display-2">{title}</h2>
				<Tile className="w-full max-w-sm rounded-3xl p-6 lg:justify-self-end">
					<p className="flex justify-between text-[15px] font-medium">
						{plan ? "Smallest plan" : "Smallest pack"} <span className="text-muted-foreground">{plan ? "Monthly" : "Paid once"}</span>
					</p>
					<p className="mt-3 font-display text-5xl font-[450] tracking-[-0.03em]">
						{plan ? plan.price : data.fromPrice}
						{plan && <span className="text-lg tracking-normal text-muted-foreground"> a month</span>}
					</p>
					<Button asChild size="lg" className="mt-5 w-full">
						<Link href="/signin" data-ml-goal="signup_click" data-ml-goal-place={place}>
							Get started
							<ChevronRight data-icon="inline-end" />
						</Link>
					</Button>
					<ul className="mt-6 flex flex-col gap-3 border-t border-border pt-5 text-[15px]">
						{included.map(([Icon, label]) => (
							<li key={label} className="flex items-center gap-3">
								<Icon aria-hidden className="size-4 text-muted-foreground" />
								{label}
							</li>
						))}
					</ul>
				</Tile>
			</Sky>
		</section>
	);
}
