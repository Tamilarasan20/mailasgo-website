import { Ban, Check, CirclePause, CreditCard, FlaskConical, Flag, GitBranch, Mail, MailCheck, MousePointerClick, Repeat, ShoppingCart, Tag, Timer, UserPlus, Webhook, Zap } from "lucide-react";
import CallToAction from "@/components/CallToAction";
import CodeCard from "@/components/CodeCard";
import Faq from "@/components/Faq";
import { FeatureHero, FeatureRow, QuietCards } from "@/components/Feature";
import SectionTitle from "@/components/SectionTitle";
import Sketch from "@/components/Sketch";
import Sky from "@/components/Sky";
import { Flow, Tile, TileRow } from "@/components/Tiles";
import { getSiteData } from "@/lib/site-data";

export const metadata = {
	title: { absolute: "Email automations · Welcome series and more with MailAsGo" },
	description: "Welcome new readers, bring back carts and follow up on failed payments. Start from 25 templates, or draw your own on a canvas.",
	alternates: { canonical: "/automations" },
};

const TEMPLATES = [
	["Newsletters", "4 templates", ["Welcome series", "Lead magnet", "Email course", "Start here"]],
	["Software", "10 templates", ["Trial onboarding", "Trial ending", "Failed payment", "Renewal reminder"]],
	["Stores", "8 templates", ["Abandoned cart", "Order thank you", "Win back", "Back in stock"]],
	["Any business", "3 templates", ["New lead", "Appointment", "Referral"]],
];

const QUESTIONS = [
	["Do automations cost extra?", "No. They're always included. Each email an automation sends counts like any other."],
	["What happens when I run out of emails?", "Automation emails wait. They go on once your plan renews or you buy credits."],
	["How many can I run?", "Up to 5 can be on at the same time for each newsletter. You can keep more as drafts."],
	["Can one person get too many emails?", "A person gets at most 2 automation emails a day, whatever they're in."],
	["Can my own app start one?", "Yes. Send an event to the API, like order.completed, and the automations that wait for it start."],
];

const EVENT = `curl https://app.mailasgo.com/api/v1/events \\
  -H "Authorization: Bearer $MAILASGO_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "contact": "jane@example.com",
    "event": "order.completed",
    "id": "order_1042",
    "data": { "total": 49 }
  }'`;

export default async function AutomationsPage() {
	const data = await getSiteData();
	return (
		<main className="overflow-x-clip">
			<FeatureHero title="Emails that send themselves" text="Someone joins, buys or goes quiet. The right email follows." place="automations_hero" second={["/help/automations", "How they work"]}>
				<Sky tone="dusk" className="grid h-[26rem] place-items-center px-5 sm:h-[32rem]">
					<Flow
						className="w-full max-w-xs"
						steps={[
							[UserPlus, "Sofia joins", "From your website", "9:41"],
							[Mail, "Welcome email", "Goes out at once", "9:42"],
							[Timer, "Wait 2 days", "Then go on", "Thu"],
							[Mail, "Your best issues", "Three to start with", "Thu"],
						]}
					/>
				</Sky>
			</FeatureHero>

			<section id="templates" className="wrap scroll-mt-20 py-16 sm:py-24">
				<SectionTitle title="Start from 25 templates." soft="Change every word." />
				<Sky tone="dusk" className="grid gap-3 p-4 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
					{TEMPLATES.map(([title, count, names]) => (
						<Tile key={title} className="p-5">
							<h3 className="text-lg font-medium">{title}</h3>
							<p className="text-[15px] text-muted-foreground">{count}</p>
							<ul className="mt-5 flex flex-col gap-3 border-t border-border pt-4 text-[15px]">
								{names.map((name) => (
									<li key={name} className="flex items-center gap-2.5">
										<Check aria-hidden className="size-4 shrink-0 text-muted-foreground" />
										{name}
									</li>
								))}
							</ul>
						</Tile>
					))}
				</Sky>
			</section>

			<FeatureRow
				id="canvas"
				title="Draw the path."
				soft="Split it where people differ."
				points={[
					[GitBranch, "Different emails for different people"],
					[Timer, "Wait for a day, a date or an event"],
					[Tag, "Add a tag or change a field"],
				]}
				more={["/help/automations", "Every step explained"]}
			>
				<Sky tone="dusk" className="grid place-items-center px-5 py-14 sm:p-14">
					<div className="w-full max-w-md">
						<TileRow icon={UserPlus} title="Someone joins" text="Tagged guide" isStrong className="mx-auto w-60" />
						<span className="mx-auto block h-6 w-px bg-foreground/45" />
						<TileRow icon={GitBranch} title="Clicked the guide?" text="Within 3 days" className="mx-auto w-60" />
						<span className="mx-auto block h-5 w-px bg-foreground/45" />
						<span className="mx-auto block h-5 w-1/2 rounded-t-2xl border-x border-t border-foreground/45" />
						<div className="grid grid-cols-2 gap-3">
							{[
								["Yes", Mail, "Next chapter"],
								["No", Repeat, "Send it again"],
							].map(([answer, Icon, title]) => (
								<Tile key={answer} className="p-4 text-center">
									<p className="text-[13px] text-muted-foreground">{answer}</p>
									<Icon className="mx-auto my-3 size-5" />
									<p className="text-sm font-medium">{title}</p>
								</Tile>
							))}
						</div>
					</div>
				</Sky>
			</FeatureRow>

			<FeatureRow
				id="goals"
				title="It stops"
				soft="when the job is done."
				text="Set a goal, like an order or a payment. Once it happens, no more emails."
				points={[
					[ShoppingCart, "Carts, with what's in them"],
					[CreditCard, "Failed payments"],
					[MousePointerClick, "Trials that are about to end"],
				]}
				flip
			>
				<Sky tone="dusk" className="grid place-items-center px-5 py-14 sm:p-16">
					<Flow
						className="w-full max-w-xs"
						steps={[
							[Zap, "cart.updated", "Coffee beans, 1 kg", "9:02"],
							[Timer, "Wait 4 hours", "Unless she orders", "13:02"],
							[Mail, "Reminder", "With a link to the cart", "13:02"],
							[Flag, "order.completed", "Goal reached", "13:20"],
						]}
					/>
				</Sky>
			</FeatureRow>

			<section id="events" className="wrap grid scroll-mt-20 items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
				<div>
					<h2 className="display-2">
						One call <span className="text-muted-foreground">from your app.</span>
					</h2>
					<p className="mt-4 max-w-md text-lg text-muted-foreground">Tell MailAsGo what happened. It starts whatever waits for it.</p>
					<ul className="mt-7 flex flex-col gap-3.5 text-[17px]">
						{[
							[Zap, "Name your own events"],
							[Repeat, "The same id twice counts once"],
							[Webhook, "Webhooks tell your app back"],
						].map(([Icon, label]) => (
							<li key={label} className="flex items-start gap-3">
								<Icon aria-hidden className="mt-1 size-4 shrink-0 text-muted-foreground" />
								{label}
							</li>
						))}
					</ul>
				</div>
				<Sky tone="night" className="min-w-0 p-4 sm:p-10">
					<CodeCard title="Send an event">{EVENT}</CodeCard>
				</Sky>
			</section>

			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="Careful by default." />
				<QuietCards
					items={[
						[<Sketch key="a" icon={FlaskConical} kind="steps" />, "Dry run", "See what one person would get. Nothing is sent."],
						[<Sketch key="b" icon={MailCheck} />, "Two a day at most", "Nobody gets a flood, whatever they're in."],
						[<Sketch key="c" icon={Ban} kind="list" />, "No loops", "One automation can't start another forever."],
						[<Sketch key="d" icon={CirclePause} />, "Stops on trouble", "It turns off if bounces or complaints climb."],
					]}
				/>
			</section>

			<Faq questions={QUESTIONS} />
			<CallToAction data={data} place="automations_end" title="Set up your welcome series today." />
		</main>
	);
}
