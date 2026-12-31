import { Ban, Bell, KeyRound, Link2, MailCheck, MousePointerClick, Plug, Send, UserMinus, UserPlus, Workflow } from "lucide-react";
import CallToAction from "@/components/CallToAction";
import Faq from "@/components/Faq";
import { FeatureHero, FeatureRow, LinkMore, QuietCards } from "@/components/Feature";
import SectionTitle from "@/components/SectionTitle";
import Sketch from "@/components/Sketch";
import Sky from "@/components/Sky";
import { Tile } from "@/components/Tiles";
import { Discord, Slack } from "@/lib/brand-icons";
import { getSiteData } from "@/lib/site-data";

export const metadata = {
	title: { absolute: "MailAsGo integrations: Slack, Discord, Zapier, Make and n8n" },
	description: "Send your newsletter's news to Slack or Discord through Zapier, Make or n8n. Or build your own with webhooks and the API.",
	alternates: { canonical: "/integrations" },
};

// What a webhook can tell another app: the app's lib/webhook-rules.js.
const EVENTS = [
	[UserPlus, "Someone subscribes"],
	[UserMinus, "Someone unsubscribes"],
	[MousePointerClick, "Someone clicks a link"],
	[MailCheck, "A campaign is sent"],
	[Bell, "An email bounces"],
	[Ban, "Someone marks it as spam"],
];

const QUESTIONS = [
	["Is there a MailAsGo app for Slack or Discord?", "Not yet. Zapier, Make or n8n sits in between: it hears from MailAsGo and posts the message for you."],
	["Does it cost extra?", "Not on MailAsGo. Zapier, Make and n8n are separate services with their own prices."],
	["What if a message doesn't arrive?", "MailAsGo tries again for about two days. If nothing gets through for days, it turns the webhook off and emails you."],
	["How many can I have?", "Up to 10 webhooks on an account."],
];

export default async function IntegrationsPage() {
	const data = await getSiteData();
	return (
		<main className="overflow-x-clip">
			<FeatureHero
				title="Works with the apps you use"
				text="Get your newsletter's news in Slack, Discord or anywhere else."
				place="integrations_hero"
				second={["/docs/webhooks", "Read the docs"]}
			>
				<Sky tone="dawn" className="grid h-[26rem] place-items-center px-5 sm:h-[28rem]">
					<div className="grid w-full max-w-sm gap-3">
						<Message icon={Slack} place="#newsletter" text="Maya just subscribed" />
						<Message icon={Discord} place="#announcements" text="Issue 12 is out" />
					</div>
				</Sky>
			</FeatureHero>

			<FeatureRow
				id="slack"
				title="Slack"
				soft="hears it first."
				text="Post to a channel when something happens."
				points={[
					[UserPlus, "New subscribers"],
					[UserMinus, "People who leave"],
					[Plug, "Through Zapier, Make or n8n"],
				]}
				more={["/integrations#connect", "How to connect"]}
			>
				<Sky tone="dawn" className="grid h-80 place-items-center px-5">
					<Message icon={Slack} place="#newsletter" text="Maya just subscribed" />
				</Sky>
			</FeatureRow>

			<FeatureRow
				id="discord"
				title="Discord"
				soft="knows it's out."
				text="Tell your server when a new issue goes out."
				points={[
					[MailCheck, "Sent campaigns"],
					[MousePointerClick, "Link clicks"],
					[Plug, "Through Zapier, Make or n8n"],
				]}
				more={["/integrations#connect", "How to connect"]}
				flip
			>
				<Sky tone="dawn" className="grid h-80 place-items-center px-5">
					<Message icon={Discord} place="#announcements" text="Issue 12 is out" />
				</Sky>
			</FeatureRow>

			<section id="connect" className="wrap scroll-mt-20 py-16 sm:py-24">
				<SectionTitle title="Connect in three steps." />
				<QuietCards
					items={[
						[<Sketch key="a" icon={Link2} />, "Copy", "Start a webhook in Zapier, Make or n8n and copy its address."],
						[<Sketch key="b" icon={KeyRound} kind="list" />, "Paste", "Add it on the API keys page in MailAsGo."],
						[<Sketch key="c" icon={Workflow} kind="steps" />, "Choose", "Pick Slack, Discord or any other app to post to."],
					]}
				/>
			</section>

			<section className="wrap py-16 text-center sm:py-24">
				<SectionTitle title="What it can tell you." />
				<ul className="grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
					{EVENTS.map(([Icon, label]) => (
						<li key={label} className="flex items-center gap-3 rounded-2xl bg-panel p-5 font-medium">
							<Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
							{label}
						</li>
					))}
				</ul>
				<div className="mt-8">
					<LinkMore href="/docs/webhooks">See what each one holds</LinkMore>
				</div>
			</section>

			<Faq questions={QUESTIONS} />
			<CallToAction data={data} place="integrations_end" title="Put your newsletter to work." />
		</main>
	);
}

function Message({ icon: Icon, place, text }) {
	return (
		<Tile className="flex w-full max-w-sm items-center gap-4 rounded-3xl p-5">
			<Icon aria-hidden className="size-8 shrink-0" />
			<span>
				<span className="block text-sm text-muted-foreground">{place}</span>
				<span className="block font-medium">{text}</span>
			</span>
			<Send aria-hidden className="ml-auto size-4 text-muted-foreground" />
		</Tile>
	);
}
