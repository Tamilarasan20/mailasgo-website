import Link from "@/components/LinkSite";
import {
	ArrowRight,
	ChartNoAxesColumn,
	Check,
	CircleCheck,
	FileSpreadsheet,
	MailCheck,
	ShieldCheck,
	Sparkles,
	Tag,
	TextCursorInput,
	Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

// The landing page's features that LandingAgents doesn't show: a card per part of the product, two to a row, each with a small
// drawing of it in markup. Every title links to its help article. The names, addresses and numbers are made up.
export default function LandingFeatures() {
	return (
		<div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-12">
			<Card title="Phone preview" href="/help/writing" text="See your issue on a phone before it goes out.">
				<MockPhone />
			</Card>
			<Card wide title="Themes" href="/help/design" text="Pick a look for your website and emails, then change its colors and fonts.">
				<MockThemes />
			</Card>
			<Card half title="Website" href="/help/website" text="Every issue gets its own page that search engines can find.">
				<MockWebsite />
			</Card>
			<Card half title="Signup forms and API" href="/help/api-and-ai" text="Grow your list from your website, your own site or your code. Double opt-in is on by default for new newsletters." chips={[[MailCheck, "Double opt-in"], [Sparkles, "Welcome email"]]}>
				<MockSignup />
			</Card>
			<Card half title="Import" href="/help/importing-contacts" text="Bring your list from any platform as a CSV. Only people who agreed to get your newsletter: every import asks you to confirm it and say how they signed up.">
				<MockImport />
			</Card>
			<Card half title="Contacts" href="/help/contacts" text="Each reader's page: what they opened and clicked, their tags and fields." chips={[[Tag, "Tags"], [TextCursorInput, "Fields"], [Users, "Segments"]]}>
				<MockContact />
			</Card>
			<Card half title="Deliverability" href="/help/deliverability" text="Built in and on by default, to keep your emails out of spam." chips={[[ShieldCheck, "DKIM, SPF and DMARC"], [Check, "One-click unsubscribe"]]}>
				<MockDeliverability />
			</Card>
			<Card half title="Your own domain" href="/help/sender-addresses" text="Send from your own domain, with each DNS record shown and checked for you.">
				<MockDomain />
			</Card>
		</div>
	);
}

function Card({ title, href, text, chips, wide = false, half = false, children }) {
	return (
		<div className={cn("flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-card p-6 sm:p-8", wide ? "lg:col-span-8" : half ? "lg:col-span-6" : "lg:col-span-4")}>
			<h3 className="text-lg font-medium">
				<Link href={href} className="group inline-flex items-center gap-1.5">
					{title}
					<ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
					<span className="sr-only">, in the help center</span>
				</Link>
			</h3>
			<p className="mt-1.5 text-pretty text-muted-foreground">{text}</p>
			{chips && (
				<div className="mt-4 flex flex-wrap gap-2">
					{chips.map(([Icon, label]) => (
						<span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-border/70 px-2.5 py-1 text-xs">
							<Icon className="size-3.5 text-muted-foreground" />
							{label}
						</span>
					))}
				</div>
			)}
			<div aria-hidden className="mt-6 flex flex-1 flex-col justify-end">
				{children}
			</div>
		</div>
	);
}

const box = "rounded-xl border border-border/70 bg-background/40";

function MockPhone() {
	const rows = [
		["The Growth Letter", "Growing a list without paying for it", true],
		["Julia M.", "Dinner on Saturday?"],
		["Calendar", "Reminder: dentist at 11:00"],
		["Tom B.", "Photos from the trip"],
	];
	return (
		<div className="mx-auto -mb-8 w-56 rounded-t-[2rem] border-x-4 border-t-4 border-muted bg-white px-3 pt-3 pb-6 text-[10px] text-neutral-900 sm:-mb-10">
			<div className="mx-auto mb-3 h-4 w-16 rounded-full bg-neutral-900" />
			<p className="rounded-full bg-neutral-100 px-3 py-1.5 text-neutral-500">Search in mail</p>
			<p className="mt-2 px-1 text-neutral-500">Primary</p>
			{rows.map(([from, subject, isNew]) => (
				<div key={from} className={cn("mt-1 flex gap-2 rounded-lg px-1.5 py-1.5", isNew && "bg-blue-50")}>
					<span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-neutral-300 text-[9px] font-semibold">{from[0]}</span>
					<span className="min-w-0">
						<span className={cn("block", isNew && "font-semibold")}>{from}</span>
						<span className="block truncate text-neutral-500">{subject}</span>
					</span>
				</div>
			))}
		</div>
	);
}

function MockThemes() {
	const themes = [
		["Broadsheet", "bg-[#1c1917]", "bg-[#e0533d]", "font-display"],
		["Midnight", "bg-[#0f172a]", "bg-[#a3e635]", "font-sans"],
		["Paper", "bg-[#f5f1e8]", "bg-[#1f2937]", "font-display"],
	];
	return (
		<div className="-mr-8 flex gap-3 overflow-hidden sm:-mr-10">
			{themes.map(([name, background, accent, font]) => (
				<div key={name} className="w-56 shrink-0 overflow-hidden rounded-xl border border-border/70">
					<div className={cn(background, "px-4 pt-4 pb-5", name === "Paper" ? "text-neutral-900" : "text-white")}>
						<div className="flex items-center justify-between text-[10px]">
							<span>The Growth Letter</span>
							<span className={cn(accent, "rounded px-1.5 py-0.5", name === "Paper" ? "text-white" : "text-neutral-900")}>Subscribe</span>
						</div>
						<p className={cn(font, "mt-5 text-center text-xl")}>The Growth Letter</p>
						<p className="mt-1 text-center text-[10px] opacity-60">One email a week about growing an audience.</p>
						<div className="mt-4 flex gap-1.5">
							<span className={cn(accent, "h-10 flex-1 rounded opacity-80")} />
							<span className={cn(accent, "h-10 flex-1 rounded opacity-50")} />
						</div>
					</div>
					<p className="flex items-center justify-between px-3 py-2 text-xs">
						{name}
						<span className={cn(accent, "size-3 rounded-full")} />
					</p>
				</div>
			))}
		</div>
	);
}

function MockWebsite() {
	return (
		<div className={cn(box, "overflow-hidden text-xs")}>
			<p className="flex items-center gap-2 border-b border-border/70 px-3 py-2">
				<span className="flex gap-1">
					{[0, 1, 2].map((index) => (
						<span key={index} className="size-2 rounded-full bg-muted-foreground/25" />
					))}
				</span>
				<span className="mx-auto font-mono text-[10px] text-muted-foreground">growth.mailasgo.com</span>
			</p>
			<div className="p-4 text-center">
				<p className="font-display text-xl">The Growth Letter</p>
				<p className="mt-1 text-muted-foreground">One email a week about growing an audience.</p>
				<div className="mx-auto mt-3 flex max-w-60 gap-1.5">
					<span className="flex-1 rounded-md border border-border/70 px-2 py-1.5 text-left text-muted-foreground">you@example.com</span>
					<span className="rounded-md bg-foreground px-2 py-1.5 text-background">Subscribe</span>
				</div>
			</div>
			<div className="grid grid-cols-2 gap-3 px-4 pb-4">
				{["Growing a list without paying for it", "The welcome email that doubled my replies"].map((title, index) => (
					<div key={title}>
						<div className={cn("h-16 rounded-lg", index ? "bg-gradient-to-br from-sky-900/60 to-muted" : "bg-gradient-to-br from-amber-900/60 to-muted")} />
						<p className="mt-1.5 text-[10px] text-muted-foreground">{index ? "Nov 4" : "Nov 11"}</p>
						<p className="font-medium">{title}</p>
					</div>
				))}
			</div>
		</div>
	);
}

function MockSignup() {
	const rows = [
		["sofia@hey.com", "Dec 18"],
		["marc@fastmail.com", "Dec 16"],
		["mei@icloud.com", "Dec 13"],
		["amara@gmail.com", "Dec 6"],
	];
	return (
		<div className="flex flex-col items-stretch text-xs">
			<div className={cn(box, "p-3")}>
				<p className="font-mono text-[10px] text-muted-foreground">yoursite.com</p>
				<div className="mt-2 flex gap-1.5">
					<span className="flex-1 rounded-md border border-border/70 px-2 py-1.5">sofia@hey.com</span>
					<span className="rounded-md bg-foreground px-2 py-1.5 text-background">Subscribe</span>
				</div>
			</div>
			<span className="mx-auto h-3 w-px bg-border" />
			<span className="mx-auto rounded-full border border-border/70 px-2.5 py-1 font-mono text-[10px]">
				POST /api/v1/contacts <span className="text-emerald-500">201</span>
			</span>
			<span className="mx-auto h-3 w-px bg-border" />
			<div className={cn(box, "divide-y divide-border/70")}>
				{rows.map(([email, date]) => (
					<p key={email} className="flex items-center justify-between gap-2 px-3 py-2">
						<span className="truncate">{email}</span>
						<span className="flex shrink-0 items-center gap-3 text-muted-foreground">
							<span className="flex items-center gap-1">
								<span className="size-1.5 rounded-full bg-emerald-500" />
								Active
							</span>
							{date}
						</span>
					</p>
				))}
			</div>
		</div>
	);
}

function MockImport() {
	return (
		<div className="flex flex-col gap-3 text-xs">
			<div className={cn(box, "p-3")}>
				<div className="flex items-center gap-3">
					<span className="flex size-8 items-center justify-center rounded-lg bg-muted">
						<FileSpreadsheet className="size-4" />
					</span>
					<span className="flex-1">
						<span className="block text-sm font-medium">subscribers.csv</span>
						<span className="text-muted-foreground">10,628 rows</span>
					</span>
					<CircleCheck className="size-5" />
				</div>
				<div className="mt-3 h-1.5 rounded-full bg-foreground" />
				<p className="mt-2 flex justify-between">
					<span>
						<strong className="font-semibold">10,482</strong> imported
					</span>
					<span className="text-muted-foreground">146 left out</span>
				</p>
			</div>
			<div className={cn(box, "divide-y divide-border/70")}>
				{["ana@gmail.com", "ben@icloud.com", "chloe@hey.com"].map((email) => (
					<p key={email} className="flex items-center justify-between px-3 py-2">
						{email}
						<span className="flex items-center gap-1 text-muted-foreground">
							<span className="size-1.5 rounded-full bg-emerald-500" />
							Active
						</span>
					</p>
				))}
			</div>
		</div>
	);
}

function MockDeliverability() {
	const rows = [
		[ChartNoAxesColumn, "New contacts in steps", "A first send goes out in slices, and stops early if bounces climb", true],
		[Users, "List cleanup", "Readers who stopped opening get one last email"],
		[ShieldCheck, "Spam protection", "Typos, throwaway and dead domains stay out"],
	];
	return (
		<div className={cn(box, "divide-y divide-border/70 text-xs")}>
			{rows.map(([Icon, title, text, hasBar]) => (
				<div key={title} className="flex gap-3 p-3">
					<span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
						<Icon className="size-4" />
					</span>
					<span className="flex-1">
						<span className="block text-sm font-medium">{title}</span>
						<span className="text-muted-foreground">{text}</span>
						{hasBar && (
							<span className="mt-2 block h-1 rounded-full bg-muted">
								<span className="block h-1 w-1/3 rounded-full bg-foreground" />
							</span>
						)}
					</span>
				</div>
			))}
		</div>
	);
}

function MockDomain() {
	return (
		<div className={cn(box, "p-3 text-xs")}>
			<p className="text-muted-foreground">From</p>
			<p className="mt-2 flex items-center gap-2 rounded-lg border border-border/70 px-3 py-2.5 text-muted-foreground">
				<span className="size-3 rounded-full border border-muted-foreground/50" />
				hello@growth.mailasgo.com
				<span className="ml-auto">Shared</span>
			</p>
			<p className="mt-2 flex items-center gap-2 rounded-lg border border-foreground px-3 py-2.5">
				<span className="size-3 rounded-full border-4 border-foreground" />
				hello@growthletter.com
				<span className="ml-auto flex items-center gap-1 text-muted-foreground">
					<span className="size-1.5 rounded-full bg-emerald-500" />
					Verified
				</span>
			</p>
			<p className="mt-3 flex gap-3 text-muted-foreground">
				{["DKIM", "Return path", "DMARC"].map((record) => (
					<span key={record} className="flex items-center gap-1">
						<Check className="size-3" />
						{record}
					</span>
				))}
			</p>
		</div>
	);
}

function MockContact() {
	return (
		<div className="flex flex-col gap-3 text-xs">
			<div className={cn(box, "p-3")}>
				<div className="flex items-center gap-2.5">
					<span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-amber-300 font-semibold text-neutral-900">S</span>
					<span className="flex-1">
						<span className="block text-sm font-medium">Sofia</span>
						<span className="text-muted-foreground">sofia@hey.com</span>
					</span>
					<span className="flex items-center gap-1 rounded-full border border-border/70 px-2 py-0.5">
						<span className="size-1.5 rounded-full bg-emerald-500" />
						Active
					</span>
				</div>
				<div className="mt-3 grid grid-cols-2 gap-2">
					{[
						["Opened", "92%"],
						["Clicked", "38%"],
					].map(([label, value]) => (
						<span key={label} className="rounded-lg bg-muted/60 p-2">
							<span className="block text-muted-foreground">{label}</span>
							<span className="text-sm font-semibold">{value}</span>
						</span>
					))}
				</div>
			</div>
			<div className={cn(box, "divide-y divide-border/70")}>
				{[
					["Tags", "design, guide"],
					["Company", "Acme Studio"],
					["Segment", "Engaged readers"],
				].map(([label, value]) => (
					<p key={label} className="flex justify-between gap-3 px-3 py-2">
						<span className="text-muted-foreground">{label}</span>
						{value}
					</p>
				))}
			</div>
		</div>
	);
}
