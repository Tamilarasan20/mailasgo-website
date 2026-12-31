import { Check, ChevronRight, KeyRound, LogIn, ShieldCheck } from "lucide-react";
import { AgentLogos, ApprovalCard, Ask, Tool } from "@/components/AgentChat";
import CallToAction from "@/components/CallToAction";
import CodeCard from "@/components/CodeCard";
import Faq from "@/components/Faq";
import { FeatureHero, FeatureRow, LinkMore } from "@/components/Feature";
import Link from "@/components/LinkSite";
import SectionTitle from "@/components/SectionTitle";
import Sky from "@/components/Sky";
import { Button } from "@/components/ui/button";
import { getQuestions } from "@/lib/questions";
import { getSiteData } from "@/lib/site-data";

export const metadata = {
	title: { absolute: "Run your newsletter from ChatGPT or Claude · MailAsGo" },
	description: "Connect ChatGPT, Claude, Cursor or Codex to MailAsGo with MCP. They write, schedule and report. You approve every send before it goes out.",
	alternates: { canonical: "/ai" },
};

const CLI = `claude mcp add --transport http --scope user \\
  mailasgo https://app.mailasgo.com/mcp \\
  --header "Authorization: Bearer $MAILASGO_API_KEY"`;

const CONTACT = `curl https://app.mailasgo.com/api/v1/contacts \\
  -H "Authorization: Bearer $MAILASGO_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "jane@example.com",
    "source": "website"
  }'`;

// Each: what it's for, what you ask, and the tools the agent runs, with what they answer.
const JOBS = [
	["Write", "Turn my notes into Tuesday's issue.", [["create_campaign", "Draft saved"], ["send_test_email", "Test sent to you"]]],
	["Grow", "Import this CSV and tag everyone course.", [["import_contacts", "1,204 added"], ["tag_contacts", "Tagged"]]],
	["Automate", "Welcome new readers with three emails.", [["create_automation", "Draft saved"], ["dry_run_automation", "Nothing sent"]]],
	["Learn", "Which issue did best this month?", [["list_campaigns", "4 issues"], ["get_campaign_report", "46.2% opened"]]],
];

export default async function AiPage() {
	const data = await getSiteData();
	const { agent } = getQuestions(data);
	return (
		<main className="overflow-x-clip">
			<FeatureHero title="Your AI does the work. You press send." text="Works with ChatGPT, Claude, Cursor, Codex and Grok." place="ai_hero" second={["/docs/mcp", "Connect it"]}>
				<Sky tone="night" className="flex h-[26rem] flex-col justify-center gap-4 px-5 sm:h-[32rem] sm:px-10">
					<Ask>Write Tuesday&apos;s issue from my notes.</Ask>
					<Tool name="create_campaign" result="Draft saved" />
					<Tool name="send_test_email" result="Test sent to you" />
					<Ask>Looks good. Schedule it for 8.</Ask>
					<Tool name="schedule_campaign" result="Waiting for you" isWaiting />
				</Sky>
			</FeatureHero>

			<section className="wrap py-16 sm:py-24">
				<SectionTitle title="Just ask." soft="It has a tool for it." />
				<ul className="grid gap-3 md:grid-cols-2">
					{JOBS.map(([title, ask, tools]) => (
						<li key={title} className="flex flex-col rounded-[1.75rem] bg-panel p-6 sm:p-8">
							<h3 className="text-lg font-medium">{title}</h3>
							<div className="mt-6 flex flex-1 flex-col gap-3">
								<Ask>{ask}</Ask>
								{tools.map(([name, result]) => (
									<Tool key={name} name={name} result={result} />
								))}
							</div>
						</li>
					))}
				</ul>
			</section>

			<FeatureRow
				id="approval"
				title="It asks first."
				soft="You click Approve."
				text="Your agent can't email your list alone. The send waits for you."
				points={[
					[ShieldCheck, "On from the start"],
					[LogIn, "Disconnect an app whenever you like"],
					[KeyRound, "It never sees your password"],
				]}
			>
				<Sky tone="night" className="grid place-items-center px-5 py-16 sm:p-20">
					<ApprovalCard />
				</Sky>
			</FeatureRow>

			<section id="connect" className="wrap scroll-mt-20 py-16 sm:py-24">
				<SectionTitle title="Connect it once." />
				<Sky tone="night" className="grid items-center gap-6 p-4 py-8 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
					<div className="p-2">
						<AgentLogos />
						<ul className="mt-6 flex flex-col gap-3.5 text-[17px]">
							{["ChatGPT, Claude and Grok: sign in", "Cursor, Codex and Claude Code: an API key"].map((label) => (
								<li key={label} className="flex items-start gap-3">
									<Check aria-hidden className="mt-1 size-4 shrink-0" />
									{label}
								</li>
							))}
						</ul>
						<Button asChild size="lg" className="mt-7">
							<Link href="/docs/mcp">
								Steps for each app
								<ChevronRight data-icon="inline-end" />
							</Link>
						</Button>
					</div>
					<CodeCard title="Claude Code">{CLI}</CodeCard>
				</Sky>
			</section>

			<section id="api" className="wrap grid scroll-mt-20 items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
				<div className="lg:order-last">
					<h2 className="display-2">
						An API <span className="text-muted-foreground">for the rest.</span>
					</h2>
					<p className="mt-4 max-w-md text-lg text-muted-foreground">Whatever your agent can do, your code can do too.</p>
					<div className="mt-6 flex flex-wrap gap-x-8">
						<LinkMore href="/docs/api">API reference</LinkMore>
						<LinkMore href="/docs/webhooks">Webhooks</LinkMore>
					</div>
				</div>
				<Sky tone="day" className="min-w-0 p-4 sm:p-10">
					<CodeCard title="Add a contact">{CONTACT}</CodeCard>
				</Sky>
			</section>

			<Faq
				questions={[
					agent,
					["Can my agent send without asking me?", "Not unless you allow it. A send waits for your approval until you turn that off yourself."],
					["Does it cost extra?", "No. The MCP server and the API come with every pack. You only use credits for the emails you send."],
					["Which ChatGPT plans can connect?", "ChatGPT decides that. Connecting your own MCP server with full access needs a Business, Enterprise or Edu plan on the web."],
				]}
			/>
			<CallToAction data={data} place="ai_end" title="Give your agent a newsletter to run." />
		</main>
	);
}
