import Link from "@/components/LinkSite";
import { ArrowRight, CalendarClock, Check, Users } from "lucide-react";
import { cn } from "@/lib/utils";

// The landing page's agent section: one issue from request to schedule, then four more requests with what comes back.
// Every tool named here is one of the app's actions, and a request only shows what that tool can do. The approval is the
// assistant asking in its own chat: MailAsGo doesn't hold a send for one. The names and numbers are made up.
export default function LandingAgents() {
	return (
		<div className="mx-auto max-w-6xl">
			<div className="grid overflow-hidden rounded-3xl border border-border/70 bg-card lg:grid-cols-12">
				<div className="flex flex-col gap-5 p-6 sm:p-8 lg:col-span-7">
					<Request>Write Tuesday&apos;s issue from my notes. Keep it short.</Request>
					<div className="flex flex-col items-start gap-2">
						<Tool name="create_campaign" result="Draft saved" />
						<Tool name="send_test_email" result="Test sent to you" />
						<p className="mt-1 max-w-md text-[15px] leading-relaxed text-pretty">
							Your draft is ready and a test is in your inbox. Schedule it for Tuesday at 8:00 AM, to 10,482 readers?
						</p>
					</div>
					<Request>Yes, schedule it.</Request>
					<div className="flex flex-col items-start gap-2">
						<Tool name="schedule_campaign" result="Scheduled" />
						<p className="mt-1 text-[15px] leading-relaxed text-pretty">Done. It goes out Tuesday at 8:00 AM.</p>
					</div>
				</div>
				<div aria-hidden className="flex flex-col justify-center border-t border-border/70 bg-background/40 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
					<Issue />
				</div>
			</div>

			<div className="mt-4 grid gap-4 md:grid-cols-2">
				<Card request="Welcome new readers, then send my guide two days later." tool="create_automation">
					<Path />
				</Card>
				<Card request="How did the last issue do?" tool="get_campaign_report">
					<Report />
				</Card>
				<Card request="Group the readers who clicked in the last 30 days." tool="create_segment">
					<div className={cn(box, "flex items-center gap-3 p-4")}>
						<span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
							<Users className="size-4" />
						</span>
						<span className="min-w-0 flex-1">
							<span className="block text-sm font-medium">Clicked lately</span>
							<span className="text-xs text-muted-foreground">Updates itself as readers click</span>
						</span>
						<span className="text-xl font-semibold tabular-nums">2,316</span>
					</div>
				</Card>
				<Card request="Anything in this draft that spam filters won't like?" tool="get_campaign_tips">
					<div className={cn(box, "p-4 text-sm")}>
						<p>
							<span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-600 dark:text-amber-400">LAST CHANCE!!!</span>
						</p>
						<p className="mt-2 text-muted-foreground">Capitals and a row of exclamation marks in the subject. Try a calmer line.</p>
					</div>
				</Card>
			</div>

			<div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
				{[
					["/docs/mcp", "Connect your agent"],
					["/docs/api", "API reference"],
					["/docs", "Read the docs"],
				].map(([href, label]) => (
					<Link key={href} href={href} className="inline-flex items-center gap-1.5 font-medium hover:underline">
						{label} <ArrowRight className="size-3.5" />
					</Link>
				))}
			</div>
		</div>
	);
}

const box = "rounded-xl border border-border/70 bg-background/40";

function Request({ children }) {
	return <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-muted px-4 py-2.5 text-[15px] text-pretty">{children}</p>;
}

function Tool({ name, result }) {
	return (
		<p className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-border/70 px-2.5 py-1.5 text-xs text-muted-foreground">
			<Check aria-hidden className="size-3.5 text-emerald-500" />
			<code className="font-mono text-[11px]">{name}</code>
			<span className="text-foreground">{result}</span>
		</p>
	);
}

function Card({ request, tool, children }) {
	return (
		<div className="flex flex-col rounded-3xl border border-border/70 bg-card p-6 sm:p-8">
			<h3 className="text-lg font-medium text-pretty">“{request}”</h3>
			<p className="mt-2 font-mono text-[11px] text-muted-foreground">{tool}</p>
			<div className="mt-6 flex flex-1 flex-col justify-end">{children}</div>
		</div>
	);
}

function Issue() {
	return (
		<div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-border/70 bg-card text-sm">
			<p className="flex items-center gap-2 border-b border-border/70 px-4 py-3 text-xs">
				<CalendarClock className="size-3.5 text-muted-foreground" />
				Tuesday, 8:00 AM
				<span className="ml-auto flex items-center gap-1.5 text-muted-foreground">
					<span className="size-1.5 rounded-full bg-emerald-500" />
					Scheduled
				</span>
			</p>
			<div className="p-5">
				<p className="text-xs text-muted-foreground">The Growth Letter</p>
				<p className="mt-2 font-display text-2xl leading-tight">Growing a list without paying for it</p>
				<p className="mt-3 leading-relaxed text-muted-foreground">Three things helped this month, and there are two I&apos;d never do again. Here they are, with the numbers.</p>
				<p className="mt-4 w-fit rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-background">Read the full story</p>
			</div>
		</div>
	);
}

function Path() {
	const steps = [
		["Right away", "Welcome to The Growth Letter"],
		["2 days later", "Your guide"],
	];
	return (
		<div className={cn(box, "text-sm")}>
			<ol className="divide-y divide-border/70">
				{steps.map(([when, subject]) => (
					<li key={when} className="flex items-center gap-4 px-4 py-3">
						<span className="w-20 shrink-0 text-xs text-muted-foreground">{when}</span>
						{subject}
					</li>
				))}
			</ol>
			<p className="border-t border-border/70 px-4 py-2.5 text-xs text-muted-foreground">Off until you say to turn it on</p>
		</div>
	);
}

function Report() {
	return (
		<div className={cn(box, "grid grid-cols-3 divide-x divide-border/70")}>
			{[
				["Opened", "58.2%"],
				["Clicked", "9.4%"],
				["Left", "0.18%"],
			].map(([label, value]) => (
				<p key={label} className="px-3 py-4 sm:px-4">
					<span className="block text-xs text-muted-foreground">{label}</span>
					<span className="mt-1 block text-lg font-semibold tabular-nums sm:text-xl">{value}</span>
				</p>
			))}
		</div>
	);
}
