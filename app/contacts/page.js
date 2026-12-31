import { Ban, Bell, CircleCheck, Code, Filter, Globe, ListChecks, MailCheck, MousePointerClick, SlidersHorizontal, Tag, UserMinus, UserPlus, Users } from "lucide-react";
import CallToAction from "@/components/CallToAction";
import Faq from "@/components/Faq";
import { FeatureHero, FeatureRow, QuietCards } from "@/components/Feature";
import SectionTitle from "@/components/SectionTitle";
import Sketch from "@/components/Sketch";
import Sky from "@/components/Sky";
import { Tile } from "@/components/Tiles";
import { getQuestions } from "@/lib/questions";
import { getSiteData } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const metadata = {
	title: { absolute: "Contacts · Unlimited subscribers on MailAsGo" },
	description: "Pay for emails, not for subscribers. Group them with tags and segments, grow with signup forms, and let readers pick the topics they want.",
	alternates: { canonical: "/contacts" },
};

const PEOPLE = [
	["Sofia Marin", "sofia@example.com", "Engaged"],
	["Marc Leroy", "marc@example.com", "Drifting away"],
	["Aiko Tanaka", "aiko@example.com", "Engaged"],
	["Jonas Weber", "jonas@example.com", "New"],
];

export default async function ContactsPage() {
	const data = await getSiteData();
	const { limit, bringList } = getQuestions(data);
	return (
		<main className="overflow-x-clip">
			<FeatureHero title="Keep every reader. For free." text="Unlimited contacts with any pack or paid plan. You pay when you email them." place="contacts_hero" second={["/migrate", "Bring your list"]}>
				<Sky tone="dawn" className="grid h-[28rem] place-items-center px-5 sm:h-[32rem]">
					<Tile className="w-full max-w-md rounded-3xl p-5">
						<div className="flex items-end justify-between border-b border-border pb-4">
							<span>
								<span className="block text-[13px] text-muted-foreground">Active contacts</span>
								<span className="font-display text-4xl font-[450] tracking-[-0.03em] tabular-nums">10,482</span>
							</span>
							<span className="text-sm font-medium">$0 a month</span>
						</div>
						<ul className="divide-y divide-border">
							{PEOPLE.map(([name, email, group]) => (
								<li key={email} className="flex items-center justify-between gap-3 py-3 text-sm">
									<span className="min-w-0">
										<span className="block font-medium">{name}</span>
										<span className="block truncate text-[13px] text-muted-foreground">{email}</span>
									</span>
									<span className="shrink-0 rounded-full bg-foreground/[0.07] px-2.5 py-1 text-xs">{group}</span>
								</li>
							))}
						</ul>
					</Tile>
				</Sky>
			</FeatureHero>

			<FeatureRow
				id="segments"
				title="Find the right people."
				soft="The list keeps itself up to date."
				points={[
					[Filter, "By opens, clicks, tags and fields"],
					[Users, "Ready-made: Engaged, Top 10%, Drifting away"],
					[Tag, "Tags and your own fields"],
				]}
				more={["/help/contacts", "Tags, fields and segments"]}
			>
				<Sky tone="dawn" className="grid place-items-center px-5 py-14 sm:p-16">
					<Tile className="w-full max-w-md rounded-3xl p-6">
						<p className="font-medium">Best readers</p>
						<ul className="mt-4 flex flex-col gap-2 text-[15px]">
							{["Opened in the last 30 days", "Clicked in the last 30 days", "Has the tag course"].map((rule, index) => (
								<li key={rule} className="flex items-center gap-3 rounded-2xl bg-foreground/[0.06] px-4 py-3">
									<span className="w-8 text-[13px] text-muted-foreground">{index === 0 ? "Who" : "and"}</span>
									{rule}
								</li>
							))}
						</ul>
						<p className="mt-5 flex items-end justify-between border-t border-border pt-4">
							<span className="text-[15px] text-muted-foreground">Right now</span>
							<span className="font-display text-3xl font-[450] tracking-[-0.03em] tabular-nums">2,316</span>
						</p>
					</Tile>
				</Sky>
			</FeatureRow>

			<FeatureRow
				id="signups"
				title="Signup forms"
				soft="for your own site."
				points={[
					[Code, "Paste one snippet"],
					[MailCheck, "New readers confirm by email"],
					[Globe, "Or use the website we host"],
				]}
				more={["/help/contacts", "How people sign up"]}
				flip
			>
				<Sky tone="dawn" className="grid place-items-center px-5 py-16 sm:p-20">
					<Tile className="w-full max-w-sm rounded-3xl p-7 text-center">
						<p className="font-display text-2xl leading-tight font-[450] tracking-[-0.02em]">One email a week about growing an audience</p>
						<span className="mt-6 block rounded-full bg-foreground/[0.06] px-5 py-3.5 text-left text-[15px]">sofia@example.com</span>
						<span className="pill-solid mt-2 block rounded-full py-3.5 text-[15px] font-medium">Subscribe</span>
						<p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-muted-foreground">
							<CircleCheck className="size-4 text-emerald-500" /> Check your inbox to confirm
						</p>
					</Tile>
				</Sky>
			</FeatureRow>

			<FeatureRow
				id="topics"
				title="Let readers choose"
				soft="what they get."
				points={[
					[Bell, "Up to 20 topics"],
					[SlidersHorizontal, "A page where readers pick theirs"],
					[UserMinus, "One click to leave, in every email"],
				]}
			>
				<Sky tone="dawn" className="grid place-items-center px-5 py-14 sm:p-16">
					<Tile className="w-full max-w-sm rounded-3xl p-6">
						<p className="font-medium">What should we send you?</p>
						<ul className="mt-3 divide-y divide-border">
							{[
								["Weekly issue", true],
								["New courses", true],
								["Events", false],
							].map(([label, on]) => (
								<li key={label} className="flex items-center justify-between py-4 text-[15px]">
									{label}
									<span className={cn("flex h-6 w-10 rounded-full p-0.5", on ? "justify-end bg-emerald-500" : "bg-foreground/15")}>
										<span className="size-5 rounded-full bg-white shadow" />
									</span>
								</li>
							))}
						</ul>
					</Tile>
				</Sky>
			</FeatureRow>

			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="A list that stays healthy." />
				<QuietCards
					items={[
						[<Sketch key="a" icon={ListChecks} kind="list" />, "Bad addresses stay out", "Typos, traps and throwaway inboxes.", "/help/importing-contacts"],
						[<Sketch key="b" icon={UserPlus} kind="steps" />, "Double opt-in", "On from the start for new newsletters.", "/help/contacts"],
						[<Sketch key="c" icon={MousePointerClick} />, "Cleanup", "Asks quiet readers if they want to stay.", "/help/deliverability"],
						[<Sketch key="d" icon={Ban} />, "Left means left", "Unsubscribed people don't come back by accident.", "/help/contacts"],
					]}
				/>
			</section>

			<Faq
				questions={[
					limit,
					bringList,
					["Can I take my contacts with me?", "Yes. Export them as a CSV whenever you like."],
					["Can I add people by hand?", "Yes. You can add contacts one at a time, import a list, or send them through the API."],
				]}
			/>
			<CallToAction data={data} place="contacts_end" title="Bring everyone. They're free to keep." />
		</main>
	);
}
