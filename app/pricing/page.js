import { Coins, Infinity as InfinityIcon, Send } from "lucide-react";
import CallToAction from "@/components/CallToAction";
import Faq from "@/components/Faq";
import { LinkMore, QuietCards } from "@/components/Feature";
import SectionTitle from "@/components/SectionTitle";
import Sketch from "@/components/Sketch";
import SliderCredits from "@/components/SliderCredits";
import { getComparisons, getOwnMonthlyDollars } from "@/lib/comparisons";
import { getQuestions } from "@/lib/questions";
import { getSiteData } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export async function generateMetadata() {
	const data = await getSiteData();
	return {
		title: { absolute: "MailAsGo pricing · Email credits that never expire" },
		description: `Email credits from ${data.fromPrice} for ${data.fromEmails} emails, paid once. No subscription, no limit on contacts, and every feature with every pack.`,
		alternates: { canonical: "/pricing" },
	};
}

export default async function PricingPage() {
	const data = await getSiteData();
	const questions = getQuestions(data);
	return (
		<main className="overflow-x-clip">
			<section className="wrap pt-12 pb-16 sm:pt-20 sm:pb-24">
				<header className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
					<h1 className="display-1 text-balance">
						Pay for emails. <span className="text-muted-foreground">Never for people.</span>
					</h1>
					<p className="mt-6 text-lg text-balance text-muted-foreground sm:text-xl">Every pack comes with every feature and unlimited contacts.</p>
				</header>
				<SliderCredits packs={data.packs} freeMonths={data.freeMonths} initialIndex={1} />
				<p className="mt-4 text-center text-sm text-muted-foreground">Tax may be added when you pay.</p>
			</section>

			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="How credits work" />
				<QuietCards
					items={[
						[<Sketch key="buy" icon={Coins} />, "Buy a pack", "Pay once. Nothing renews on its own."],
						[<Sketch key="send" icon={Send} kind="steps" />, "Send", "One email to one contact uses one credit."],
						[<Sketch key="keep" icon={InfinityIcon} />, "Keep the rest", "Credits wait for you, for as long as it takes."],
					]}
				/>
			</section>

			<AllPacks packs={data.packs} />
			<NextToOthers centsPer1000={data.dearestRateCents} />
			<Faq questions={[questions.expire, questions.oneEmail, questions.limit, questions.runOut, questions.trial, questions.monthly, questions.perEmail]} />
			<CallToAction data={data} place="pricing_end" />
		</main>
	);
}

function AllPacks({ packs }) {
	const groups = [
		["Paid once", packs.filter((pack) => !pack.monthly)],
		["Every month, for large lists", packs.filter((pack) => pack.monthly)],
	];
	return (
		<section className="wrap py-16 sm:py-24">
			<h2 className="display-2">Every pack</h2>
			<div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
				{groups.map(([title, items]) => (
					<table key={title} className="h-fit w-full text-left tabular-nums">
						<caption className="pb-3 text-left text-[15px] text-muted-foreground">{title}</caption>
						<thead className="sr-only">
							<tr>
								<th scope="col">Emails</th>
								<th scope="col">Per 1,000 emails</th>
								<th scope="col">Price</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-border border-y border-border">
							{items.map((pack) => (
								<tr key={pack.key}>
									<th scope="row" className="py-4 text-lg font-medium">
										{pack.emails}
									</th>
									<td className="py-4 text-[15px] text-muted-foreground">{(pack.periods?.month ?? pack).perThousand} per 1,000</td>
									<td className="py-4 text-right text-lg font-medium whitespace-nowrap">
										{pack.price}
										{pack.monthly && <span className="text-[15px] font-normal text-muted-foreground"> a month</span>}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				))}
			</div>
		</section>
	);
}

function NextToOthers({ centsPer1000 }) {
	const others = getComparisons(centsPer1000);
	const most = Math.max(...others.map((other) => other.dollars));
	const own = { name: "MailAsGo", plan: "At our smallest pack's rate", dollars: getOwnMonthlyDollars(centsPer1000), logo: "/logo.png" };
	return (
		<section className="wrap py-16 sm:py-24">
			<h2 className="display-2">
				The same newsletter, <span className="text-muted-foreground">four bills.</span>
			</h2>
			<p className="mt-4 text-lg text-muted-foreground">5,000 subscribers, one email a week.</p>
			<ul className="mt-10 flex flex-col gap-5 sm:gap-3">
				{[own, ...others].map(({ name, plan, dollars, logo }, index) => (
					<li key={name} className="grid items-center gap-x-6 gap-y-3 sm:grid-cols-[16rem_1fr]">
						<span className="flex items-center gap-3">
							{/* eslint-disable-next-line @next/next/no-img-element -- a small static logo */}
							<img src={logo} alt="" width={64} height={64} className="size-9 rounded-xl object-cover" />
							<span>
								<span className="block font-medium">{name}</span>
								<span className="block text-sm text-muted-foreground">{plan}</span>
							</span>
						</span>
						<span className="flex items-center gap-4">
							<span className={cn("h-12 rounded-xl", index === 0 ? "bg-blue-500" : "bg-foreground/10")} style={{ width: `${(dollars / most) * 62}%` }} />
							<span className="font-display text-2xl font-[450] whitespace-nowrap tabular-nums">
								${dollars}
								<span className="text-[15px] text-muted-foreground"> a month</span>
							</span>
						</span>
					</li>
				))}
			</ul>
			<p className="mt-6 text-sm text-muted-foreground">Their prices were checked in December 2026 and may have changed.</p>
			<div className="mt-2">
				<LinkMore href="/compare">See more comparisons</LinkMore>
			</div>
		</section>
	);
}
