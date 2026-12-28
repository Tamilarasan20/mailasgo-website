"use client";

import { useEffect, useState } from "react";
import Link from "@/components/LinkSite";
import {
	BarChart3,
	CalendarClock,
	ChevronLeft,
	ChevronRight,
	Clock,
	FlaskConical,
	Globe,
	KeyRound,
	Archive,
	LayoutGrid,
	Monitor,
	Smartphone,
	Lock,
	Mail,
	Newspaper,
	PenLine,
	Search,
	Send,
	Sparkles,
	Split,
	Trash2,
	UserPlus,
	Users,
	Workflow,
} from "lucide-react";
import LogoWordmark from "@/components/LogoWordmark";
import { cn } from "@/lib/utils";

// The landing page's picture of the dashboard: a browser window with a tab for each part, drawn in markup so it stays
// sharp and follows the theme. The newsletter, readers and numbers in it are made up.
export default function LandingPreview() {
	const [tab, setTab] = useState(TABS[0].id);
	const [playing, setPlaying] = useState(true);
	const { url, nav, Panel } = SCREENS[tab];

	// The tabs play through on their own, each for a few seconds, until the visitor picks one.
	useEffect(() => {
		if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
		const timer = setTimeout(() => {
			const next = (TABS.findIndex(({ id }) => id === tab) + 1) % TABS.length;
			setTab(TABS[next].id);
		}, TABS.find(({ id }) => id === tab).ms);
		return () => clearTimeout(timer);
	}, [tab, playing]);

	return (
		<div className="mx-auto flex w-full max-w-6xl flex-col items-center">
			<div role="tablist" aria-label="MailAsGo, a look inside" className="inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full bg-foreground/[0.045] p-1 ring-1 ring-foreground/[0.06] sm:gap-1">
				{TABS.map(({ id, label, icon: Icon }) => (
					<button
						key={id}
						type="button"
						role="tab"
						aria-selected={tab === id}
						onClick={() => {
							setPlaying(false);
							setTab(id);
						}}
						className={cn(
							"relative flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-[13px] font-medium whitespace-nowrap transition-colors active:scale-[0.97] sm:px-5 sm:text-sm",
							tab === id ? "bg-card text-foreground shadow-[0_0_0_1px_var(--color-border)]" : "text-muted-foreground hover:text-foreground"
						)}
					>
						<Icon className="hidden size-4 sm:block" />
						{label}
						{playing && tab === id && (
							<span aria-hidden key={tab} className="absolute inset-x-4 bottom-1 h-px origin-left animate-[preview-progress_linear_forwards] bg-foreground/40" style={{ animationDuration: `${TABS.find(({ id: current }) => current === tab).ms}ms` }} />
						)}
					</button>
				))}
			</div>

			<div className="mt-8 w-full max-w-[62rem] overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_40px_120px_-40px_rgb(0_0_0/0.65)]">
				<div className="relative flex h-10 items-center border-b border-border/80 px-4">
					<span className="flex gap-1.5">
						{[0, 1, 2].map((dot) => (
							<span key={dot} className="size-2.5 rounded-full bg-muted-foreground/25" />
						))}
					</span>
					<span className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-md bg-muted/70 px-3 py-1 font-mono text-[11px] text-muted-foreground sm:text-xs">
						<Lock className="size-3" />
						{url}
					</span>
				</div>
				<div className="flex h-[29.5rem] sm:h-[33.5rem]">
					{nav && <Sidebar active={nav} />}
					<div key={tab} className="min-w-0 flex-1 animate-enter overflow-hidden">
						<Panel />
					</div>
				</div>
			</div>

			<p className="mt-10 text-center text-[15px] text-muted-foreground">
				Everything you see here, your AI agent can do too.{" "}
				<Link href="/#agents" className="font-medium whitespace-nowrap text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
					See how
				</Link>
			</p>
			<ul className="mt-4 flex flex-wrap justify-center gap-3">
				{AGENT_LOGOS.map(({ name, src }) => (
					<li key={name} title={name}>
						{/* eslint-disable-next-line @next/next/no-img-element -- small static logos */}
						<img src={src} alt={name} width={36} height={36} className="size-9" />
					</li>
				))}
			</ul>
		</div>
	);
}

const AGENT_LOGOS = [
	{ name: "ChatGPT", src: "/logos/agents/chatgpt.svg" },
	{ name: "Claude", src: "/logos/agents/claude.svg" },
	{ name: "Cursor", src: "/logos/agents/cursor.svg" },
	{ name: "Codex", src: "/logos/agents/codex.svg" },
	{ name: "Grok", src: "/logos/agents/grok.svg" },
];

const TABS = [
	{ id: "write", label: "Write", icon: PenLine, ms: 9500 },
	{ id: "schedule", label: "Schedule", icon: CalendarClock, ms: 5000 },
	{ id: "stats", label: "Stats", icon: BarChart3, ms: 5000 },
	{ id: "website", label: "Website", icon: Globe, ms: 6500 },
	{ id: "automations", label: "Automations", icon: Workflow, ms: 6000 },
];

const NAV = [
	["Overview", LayoutGrid],
	["Campaigns", Send],
	["Automations", Workflow],
	["Contacts", Users],
	["Newsletters", Newspaper],
	["Domains", Globe],
	["API keys", KeyRound],
];

function Sidebar({ active }) {
	return (
		<aside className="hidden w-48 shrink-0 flex-col border-r border-border/80 p-3 text-sm md:flex">
			<LogoWordmark className="mb-5 px-2 pt-2" />
			<nav className="flex flex-col gap-0.5">
				{NAV.map(([label, Icon]) => (
					<span key={label} className={cn("flex items-center gap-2.5 rounded-lg px-2.5 py-2", label === active ? "bg-muted text-foreground" : "text-muted-foreground")}>
						<Icon className="size-4" />
						{label}
					</span>
				))}
			</nav>
			<span className="mt-auto flex items-center gap-2 px-2 pb-1">
				{/* eslint-disable-next-line @next/next/no-img-element -- a static picture in a drawn preview */}
				<img src="/landing/avatar-tk.jpg" alt="" className="size-6 rounded-full object-cover" />
				TK
			</span>
		</aside>
	);
}

function Avatar({ letter, className }) {
	return (
		<span className={cn("flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-sky-300 font-semibold text-neutral-900", className)}>
			{letter}
		</span>
	);
}

function NewsletterIcon({ className }) {
	// eslint-disable-next-line @next/next/no-img-element -- a static picture in a drawn preview
	return <img src="/landing/mascot-icon.jpg" alt="" className={cn("shrink-0 rounded-md object-cover", className)} />;
}

function Pill({ children, className }) {
	return <span className={cn("inline-flex items-center gap-1.5 rounded-lg border border-border/80 px-3 py-1.5 text-xs sm:text-sm", className)}>{children}</span>;
}

function CampaignBar({ status, statusDot }) {
	return (
		<div className="flex h-14 items-center gap-3 border-b border-border/80 px-4 text-sm sm:px-5">
			<NewsletterIcon className="size-6" />
			<span className="hidden text-muted-foreground sm:inline">Campaigns</span>
			<ChevronRight className="hidden size-4 text-muted-foreground sm:block" />
			<span className="truncate">5 tools that grew my list to 10,000</span>
			<span className="ml-auto flex shrink-0 items-center gap-2">
				<span className="hidden items-center gap-1.5 rounded-full border border-border/80 px-2.5 py-1 text-xs lg:inline-flex">
					<span className={cn("size-1.5 rounded-full", statusDot)} />
					{status}
				</span>
				<Pill className="hidden lg:inline-flex">
					<FlaskConical className="size-3.5" /> Test
				</Pill>
				<Pill className="hidden sm:inline-flex">
					<CalendarClock className="size-3.5" /> Schedule
				</Pill>
				<Pill className="border-transparent bg-foreground text-background">
					<Send className="size-3.5" /> Send
				</Pill>
			</span>
		</div>
	);
}

// Types text in word by word from `at` milliseconds, `gap` apart, the way the editor fills as someone writes.
function Typed({ text, at, gap = 30 }) {
	return text.split(" ").map((word, index) => (
		<span key={index} className="preview-word" style={{ "--at": at + index * gap }}>
			{index ? ` ${word}` : word}
		</span>
	));
}

const LIST = [
	{ at: 3450, text: "A welcome email that asks one question. Replies doubled." },
	{ at: 3750, text: "A signup form under every post, not only on the home page." },
	{ at: 4050, text: "Sending on Tuesday at 8 AM, when my readers open most." },
];

function PanelWrite() {
	return (
		<div className="relative flex h-full flex-col">
			<CampaignBar status="Draft" statusDot="bg-muted-foreground" />
			<div className="flex-1 overflow-hidden px-4 py-5 sm:px-6">
				<div className="mx-auto h-full max-w-3xl overflow-hidden rounded-xl border border-border/80 text-sm">
					<p className="border-b border-border/80 px-4 py-3">
						<span className="mr-4 text-muted-foreground">Subject</span>
						<Typed text="5 tools that grew my list to 10,000" at={300} gap={60} />
					</p>
					<p className="border-b border-border/80 px-4 py-3 text-muted-foreground">
						<span className="mr-4">Preview</span>
						<Typed text="What worked, what didn't, and what it cost." at={700} />
					</p>
					<div className="flex gap-1 border-b border-border/80 px-3 py-2 text-muted-foreground">
						{["B", "I", "H₂", "•", "▣"].map((tool) => (
							<span key={tool} className="flex size-7 items-center justify-center rounded-md text-xs">
								{tool}
							</span>
						))}
					</div>
					<div className="mx-auto max-w-xl px-6 py-6">
						<p className="text-xl font-semibold tracking-tight">
							<Typed text="Growing a list without paying for it" at={1200} gap={55} />
						</p>
						<p className="mt-3 text-muted-foreground">
							<Typed text="Hi friend," at={1650} gap={40} />
						</p>
						<p className="mt-2 leading-relaxed text-muted-foreground">
							<Typed text="Last month this newsletter passed 10,000 readers. Here is everything that helped, and what I'd never do again." at={1800} gap={28} />
						</p>
						<div className="preview-step mt-4 aspect-[16/7] overflow-hidden rounded-lg bg-muted" style={{ "--at": 2500 }}>
							{/* eslint-disable-next-line @next/next/no-img-element -- a static picture in a drawn preview */}
							<img src="/landing/issue-list.jpg" alt="" className="preview-word size-full object-cover" style={{ "--at": 2950 }} />
						</div>
						<p className="mt-4 font-semibold">
							<Typed text="What worked" at={3300} gap={60} />
						</p>
						<ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
							{LIST.map(({ at, text }) => (
								<li key={at} className="preview-word" style={{ "--at": at }}>
									<Typed text={text} at={at} gap={26} />
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
			<PhoneSequence />
		</div>
	);
}

const INBOX = [
	{ from: "The Growth Letter", time: "8:00 AM", subject: "5 tools that grew my list to 10,000", preview: "What worked, what didn't, and what it cost.", icon: true, unread: true },
	{ from: "Julia Martins", time: "7:42 AM", subject: "Dinner on Saturday?", preview: "We found a new place near the park, want to come?", avatar: "/landing/avatar-julia.jpg" },
	{ from: "Sam Okafor", time: "Yesterday", subject: "Photos from the trip", preview: "Finally uploaded them all, the lake ones are great.", avatar: "/landing/avatar-sam.jpg" },
	{ from: "Weekly receipts", time: "Mon", subject: "Your receipt for December", preview: "Thanks for your order. Here is your summary.", letter: "W" },
];

// After the issue is written the preview opens it on a phone: the inbox slides up, its first row is tapped, and the
// email slides in over it.
function PhoneSequence() {
	return (
		<div aria-hidden className="absolute inset-0 z-10 flex flex-col items-center overflow-hidden">
			<div className="preview-dissolve absolute inset-0 bg-black/70" style={{ "--at": 4750 }} />
			<p className="preview-step relative z-10 mt-3 flex shrink-0 gap-0.5 rounded-full bg-zinc-900 p-0.5 text-[11px] font-medium ring-1 ring-white/10" style={{ "--at": 4850 }}>
				<span className="flex h-6 items-center gap-1 rounded-full px-2.5 text-white/70">
					<Monitor className="size-3" />
					Desktop
				</span>
				<span className="flex h-6 items-center gap-1 rounded-full bg-white px-2.5 text-zinc-900">
					<Smartphone className="size-3" />
					Mobile
				</span>
			</p>
			<div className="preview-slide-up relative mt-3 flex w-[17rem] flex-1 flex-col rounded-t-[2.625rem] bg-zinc-950 px-2.5 pt-2.5 ring-1 ring-white/15" style={{ "--at": 4850 }}>
				<div className="relative flex flex-1 flex-col overflow-hidden rounded-t-[2rem] bg-white text-zinc-900">
					<div className="relative flex h-8 shrink-0 items-center justify-between pr-4 pl-6 text-[11px] font-semibold tabular-nums">
						<span>9:41</span>
						<span className="absolute top-2 left-1/2 h-[18px] w-16 -translate-x-1/2 rounded-full bg-zinc-950" />
						<span className="h-2.5 w-5 rounded-[3px] border border-zinc-400 p-px">
							<span className="block h-full w-3/4 rounded-[1px] bg-emerald-500" />
						</span>
					</div>
					<div className="relative flex-1">
						<div className="preview-screen-back absolute inset-0 bg-white" style={{ "--at": 6150 }}>
							<div className="mx-3 mt-1 flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-2 text-[11px] text-zinc-500">
								<Search className="size-3.5" />
								Search in mail
								{/* eslint-disable-next-line @next/next/no-img-element -- a static picture in a drawn preview */}
								<img src="/landing/avatar-tk.jpg" alt="" className="ml-auto size-5 rounded-full object-cover" />
							</div>
							<p className="mt-3 px-4 text-[11px] font-medium text-zinc-500">Primary</p>
							{INBOX.map((mail, index) => (
								<div key={mail.from} className="relative isolate flex gap-2.5 px-4 py-2.5">
									{index === 0 && <span className="preview-word absolute inset-0 -z-10 bg-[#d3e3fd]" style={{ "--at": 5900 }} />}
									<MailAvatar {...mail} />
									<div className="min-w-0 flex-1 text-[11px] leading-snug">
										<p className="flex justify-between gap-2">
											<span className={cn("truncate", mail.unread && "font-semibold")}>{mail.from}</span>
											<span className={cn("shrink-0 text-zinc-500", mail.unread && "font-semibold text-zinc-900")}>{mail.time}</span>
										</p>
										<p className={cn("truncate", mail.unread && "font-semibold")}>{mail.subject}</p>
										<p className="truncate text-zinc-500">{mail.preview}</p>
									</div>
								</div>
							))}
						</div>
						<div className="preview-screen-in absolute inset-0 overflow-hidden bg-white" style={{ "--at": 6150 }}>
							<div className="flex items-center justify-between px-3 py-1.5 text-zinc-600">
								<ChevronLeft className="size-4" />
								<span className="flex gap-3">
									<Archive className="size-3.5" />
									<Trash2 className="size-3.5" />
									<Mail className="size-3.5" />
								</span>
							</div>
							<p className="px-4 text-[15px] leading-snug">
								5 tools that grew my list to 10,000 <span className="rounded bg-zinc-100 px-1 align-middle text-[9px] text-zinc-500">Inbox</span>
							</p>
							<div className="mt-2.5 flex items-center gap-2 px-4">
								<MailAvatar icon />
								<p className="text-[11px] leading-tight">
									<span className="font-semibold">The Growth Letter</span> <span className="text-zinc-500">8:00 AM</span>
									<span className="block text-zinc-500">to me</span>
								</p>
							</div>
							<div className="px-4 pt-4">
								<p className="text-[13px] leading-snug font-bold">Growing a list without paying for it</p>
								<p className="mt-1.5 text-[10.5px] leading-relaxed text-zinc-600">Last month this newsletter passed 10,000 readers. Here is everything that helped.</p>
								{/* eslint-disable-next-line @next/next/no-img-element -- a static picture in a drawn preview */}
								<img src="/landing/issue-list.jpg" alt="" className="mt-3 aspect-[16/10] w-full rounded-lg object-cover" />
								<p className="mt-3 text-[12px] font-bold">What worked</p>
								<ul className="mt-1 list-disc space-y-1 pl-4 text-[10.5px] text-zinc-600">
									{LIST.map(({ text }) => (
										<li key={text}>{text}</li>
									))}
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function MailAvatar({ icon, avatar, letter }) {
	if (icon) {
		return (
			// eslint-disable-next-line @next/next/no-img-element -- a static picture in a drawn preview
			<img src="/landing/mascot-icon.jpg" alt="" className="size-8 shrink-0 rounded-full object-cover" />
		);
	}
	if (avatar) {
		// eslint-disable-next-line @next/next/no-img-element -- a static picture in a drawn preview
		return <img src={avatar} alt="" className="size-8 shrink-0 rounded-full object-cover" />;
	}
	return <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-[13px] font-medium text-white">{letter}</span>;
}

// A style that starts an element's entrance `ms` milliseconds into its tab's timeline.
function at(ms) {
	return { "--at": ms };
}

// A choice that the preview picks partway through: shown plain, then the picked look steps in over it.
function Picked({ label, when, className, pickedClassName }) {
	return (
		<span className={cn("relative", className)}>
			{label}
			<span className={cn("preview-step absolute inset-0 flex items-center justify-center", pickedClassName)} style={at(when)}>
				{label}
			</span>
		</span>
	);
}

function PanelSchedule() {
	return (
		<div className="flex h-full flex-col">
			<CampaignBar status="Scheduled" statusDot="bg-sky-500" />
			<div className="flex flex-1 items-center justify-center overflow-hidden p-4">
				<div className="w-full max-w-lg rounded-2xl border border-border/80 bg-card p-5 text-sm shadow-2xl sm:p-6">
					<p className="text-lg font-semibold">Schedule</p>
					<p className="mt-1 text-muted-foreground">Goes out to 10,482 contacts. You can keep editing until then.</p>
					<div className="preview-step mt-5 flex items-center justify-between gap-4 rounded-xl bg-muted/60 p-4" style={at(400)}>
						<div>
							<p className="flex items-center gap-1.5 text-xs text-muted-foreground">
								<Sparkles className="size-3.5" /> Best time to send
							</p>
							<p className="mt-1.5">Your readers open most on Tuesday around 8 AM</p>
						</div>
						<div className="shrink-0">
							<div className="grid grid-cols-7 gap-1">
								{Array.from({ length: 42 }, (_, index) => (
									<span
										key={index}
										className={cn("preview-word size-2 rounded-full", index % 7 === 1 ? (index > 20 ? "bg-foreground" : "bg-foreground/60") : "bg-muted-foreground/30")}
										style={at(550 + index * 12)}
									/>
								))}
							</div>
							<p className="mt-1 grid grid-cols-7 text-center text-[9px] text-muted-foreground">
								{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
									<span key={index} className={cn(index === 1 && "font-semibold text-foreground")}>
										{day}
									</span>
								))}
							</p>
						</div>
					</div>
					<p className="mt-5 text-xs text-muted-foreground">Day</p>
					<div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">
						{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) =>
							day === "Tue" ? (
								<Picked key={day} label={day} when={1500} className="rounded-lg py-2.5" pickedClassName="rounded-lg bg-foreground font-medium text-background" />
							) : (
								<span key={day} className="rounded-lg py-2.5">
									{day}
								</span>
							)
						)}
					</div>
					<p className="mt-4 text-xs text-muted-foreground">Time</p>
					<div className="mt-2 flex flex-wrap gap-1.5 text-xs text-muted-foreground">
						{["7:00 AM", "8:00 AM", "12:00 PM", "6:00 PM"].map((time) =>
							time === "8:00 AM" ? (
								<Picked key={time} label={time} when={1750} className="rounded-full border border-border/80 px-3 py-1.5" pickedClassName="-m-px rounded-full bg-foreground font-medium text-background" />
							) : (
								<span key={time} className="rounded-full border border-border/80 px-3 py-1.5">
									{time}
								</span>
							)
						)}
					</div>
					<p className="relative mt-4 rounded-lg bg-muted/60 px-3 py-2.5">
						<span className="text-muted-foreground">Pick a day and a time</span>
						<span className="preview-step absolute inset-0 rounded-lg bg-muted px-3 py-2.5" style={at(1900)}>
							Tue, 8:00 AM
						</span>
					</p>
					<div className="mt-5 flex justify-end gap-2">
						<Pill>Cancel</Pill>
						<Pill className="border-transparent bg-foreground text-background">
							<CalendarClock className="size-3.5" /> Schedule
						</Pill>
					</div>
				</div>
			</div>
		</div>
	);
}

const LINE = [62, 60, 57, 55, 54, 52, 51, 50, 49, 48, 47, 46, 45, 44, 42, 40, 38, 36, 35, 33, 31, 29, 26, 25, 24];
const LINE_LAST_PERIOD = [92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82, 81, 80, 78, 76, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65];

function toPath(points) {
	return points.map((y, index) => `${index === 0 ? "M" : "L"}${(index / (points.length - 1)) * 100},${y}`).join(" ");
}

const ISSUES = [
	["Growing a list without paying for it", "58.2%", "/landing/issue-list.jpg"],
	["The welcome email that doubled my replies", "61.4%", "/landing/issue-welcome.jpg"],
	["What I learned from 50 issues", "55.9%", "/landing/issue-writing.jpg"],
	["Is a newsletter still worth it?", "57.3%", "/landing/issue-cafe.jpg"],
];

function PanelStats() {
	return (
		<div className="flex h-full flex-col gap-4 overflow-hidden p-4 text-sm sm:p-6">
			<div className="flex items-center justify-between">
				<span className="flex items-center gap-2.5 font-medium">
					<NewsletterIcon className="size-7" />
					The Growth Letter
				</span>
				<span className="flex rounded-lg bg-muted/60 p-0.5 text-xs">
					<span className="px-2.5 py-1 text-muted-foreground">7 days</span>
					<span className="rounded-md bg-background px-2.5 py-1">30 days</span>
				</span>
			</div>
			<div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
				{[
					["Sent", "42.8K", "+9%"],
					["Opened", "58.2%", "+1.8%"],
					["Clicked", "9.4%", "+0.6%"],
					["Unsubscribed", "0.18%", "−0.04%"],
				].map(([label, value, change], index) => (
					<div key={label} className="preview-step rounded-xl border border-border/80 p-4" style={at(150 + index * 90)}>
						<p className="text-muted-foreground">{label}</p>
						<p className="mt-1 text-xl font-semibold tabular-nums">{value}</p>
						<p className="mt-0.5 text-xs text-emerald-500 tabular-nums">{change}</p>
					</div>
				))}
			</div>
			<div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
				<div className="flex min-h-0 flex-col rounded-xl border border-border/80 p-4">
					<p className="text-muted-foreground">Subscribers</p>
					<p className="mt-1 text-3xl font-semibold tabular-nums">
						10,482 <span className="text-sm font-normal text-emerald-500">+1,204 in 30 days</span>
					</p>
					<svg viewBox="0 0 100 100" preserveAspectRatio="none" className="preview-reveal-x mt-4 min-h-0 w-full flex-1" style={at(500)}>
						{[25, 50, 75].map((y) => (
							<line key={y} x1="0" x2="100" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.08" strokeDasharray="1 1.5" vectorEffect="non-scaling-stroke" />
						))}
						<path d={`${toPath(LINE)} L100,100 L0,100 Z`} fill="currentColor" fillOpacity="0.06" />
						<path d={toPath(LINE)} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
						<path d={toPath(LINE_LAST_PERIOD)} fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
					</svg>
				</div>
				<div className="hidden rounded-xl border border-border/80 lg:block">
					<p className="flex justify-between border-b border-border/80 px-4 py-3 text-muted-foreground">
						Recent issues <span>Opened</span>
					</p>
					{ISSUES.map(([title, opened, image], index) => (
						<p key={title} className="preview-step flex items-center gap-3 border-b border-border/60 px-4 py-3 last:border-0" style={at(700 + index * 90)}>
							{/* eslint-disable-next-line @next/next/no-img-element -- a static picture in a drawn preview */}
							<img src={image} alt="" className="h-7 w-11 shrink-0 rounded-md object-cover" />
							<span className="min-w-0 flex-1 truncate">{title}</span>
							<span className="tabular-nums">{opened}</span>
						</p>
					))}
				</div>
			</div>
		</div>
	);
}

// The newsletter's site in each theme the switcher shows. A theme is the page's colors and type, so the site is drawn
// once and each theme repaints it through the same CSS variables the app's own colors use.
const THEMES = [
	{ name: "MailAsGo", swatch: ["bg-neutral-300", "bg-neutral-500"] },
	{
		name: "Broadsheet",
		swatch: ["bg-[#f5f0e8]", "bg-[#e0533d]"],
		at: 2200,
		font: "font-display",
		vars: { "--background": "#f5f0e8", "--foreground": "#1a1a1a", "--card": "#fbf8f5", "--muted": "#ebe4d8", "--muted-foreground": "#6b6359", "--border": "#ddd4c4" },
	},
	{
		name: "Midnight",
		swatch: ["bg-[#121a30]", "bg-[#a3e635]"],
		at: 4000,
		vars: { "--background": "#0b1020", "--foreground": "#e8ecf5", "--card": "#121a30", "--muted": "#1b2540", "--muted-foreground": "#8b96b0", "--border": "#25304d" },
	},
];

function PanelWebsite() {
	return (
		<div className="relative h-full overflow-hidden text-sm">
			<Site />
			{THEMES.filter((theme) => theme.vars).map((theme) => (
				<div key={theme.name} className="preview-dissolve absolute inset-0" style={{ ...at(theme.at), ...theme.vars }}>
					<Site font={theme.font} still />
				</div>
			))}
			<div className="preview-step absolute inset-x-0 bottom-5 z-10 flex justify-center" style={at(1500)}>
				<div className="flex gap-1 rounded-full border border-border/80 bg-card/90 p-1 text-xs shadow-xl backdrop-blur">
					{THEMES.map(({ name, swatch }, index) => (
						<span key={name} className="relative isolate flex items-center gap-1.5 rounded-full px-3 py-1.5 text-muted-foreground">
							<ThemeHighlight index={index} />
							<span className="flex">
								<span className={cn("size-3 rounded-full ring-2 ring-card", swatch[0])} />
								<span className={cn("-ml-1 size-3 rounded-full ring-2 ring-card", swatch[1])} />
							</span>
							<span className={cn(index === 0 && "text-foreground")}>{name}</span>
						</span>
					))}
				</div>
			</div>
		</div>
	);
}

// The switcher's highlight follows the theme on screen: the first until the second dissolves in, and so on.
function ThemeHighlight({ index }) {
	const showAt = index === 0 ? null : THEMES[index].at;
	const hideAt = THEMES[index + 1]?.at;
	const highlight = <span className={cn("absolute inset-0 -z-10 rounded-full bg-muted", hideAt && "preview-hide")} style={hideAt ? at(hideAt) : undefined} />;
	if (showAt === null) return highlight;
	return (
		<span className="preview-word absolute inset-0 -z-10" style={at(showAt)}>
			{highlight}
		</span>
	);
}

function Site({ font, still }) {
	// A repainted copy is already built when it dissolves in, so only the first one plays the build.
	const step = (ms) => (still ? {} : { className: "preview-step", style: at(ms) });
	return (
		<div className={cn("flex h-full flex-col bg-background text-foreground", font)}>
			<div className="flex h-14 shrink-0 items-center justify-between border-b border-border/80 px-5">
				<span className="flex items-center gap-2.5">
					<NewsletterIcon className="size-7" />
					The Growth Letter
				</span>
				<span className="rounded-lg bg-foreground px-3 py-1.5 font-sans text-xs font-medium text-background">Subscribe</span>
			</div>
			<div className="flex-1 overflow-hidden [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:24px_24px]">
				<div className="flex flex-col items-center px-5 pt-8 text-center">
					<span {...step(100)}>
						<NewsletterIcon className="size-14 rounded-2xl" />
					</span>
					<p {...step(180)}>
						<span className="mt-4 block text-3xl font-semibold tracking-tight">The Growth Letter</span>
					</p>
					<p {...step(260)}>
						<span className="mt-2 block text-muted-foreground">How to grow an audience on a budget, every Tuesday.</span>
					</p>
					<div {...step(340)} className={cn("mt-5 w-full max-w-md", !still && "preview-step")}>
						<div className="flex items-center gap-2 rounded-xl border border-border/80 bg-card p-1.5 pl-4 font-sans">
							<span className="flex-1 text-left text-muted-foreground">you@example.com</span>
							<span className="rounded-lg bg-foreground px-3.5 py-2 font-medium text-background">Subscribe</span>
						</div>
					</div>
					<p {...step(420)}>
						<span className="mt-3 block font-sans text-xs text-muted-foreground">Join 10,482 readers. Free, unsubscribe anytime.</span>
					</p>
				</div>
				<div className="mx-auto mt-8 max-w-4xl px-5 sm:px-10">
					<p className="border-b border-border/80 pb-3 text-left text-muted-foreground">Latest issues</p>
					<div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
						{ISSUES.map(([title, , image], index) => (
							<div key={title} className={cn("text-left", !still && "preview-step")} style={still ? undefined : at(520 + index * 90)}>
								{/* eslint-disable-next-line @next/next/no-img-element -- a static picture in a drawn preview */}
								<img src={image} alt="" className="aspect-[16/10] w-full rounded-xl border border-border/60 object-cover" />
								<p className="mt-2 font-sans text-xs text-muted-foreground">{["Dec 16", "Dec 9", "Dec 2", "Nov 25"][index]}</p>
								<p className="font-medium">{title}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

function FlowCard({ icon: Icon, kind, title, note, when, stat }) {
	return (
		<div className="preview-step w-full overflow-hidden rounded-xl border border-border/80 bg-card" style={at(when)}>
			<div className="flex items-center gap-3 px-3.5 py-2">
				<span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted">
					<Icon className="size-3.5" />
				</span>
				<span className="min-w-0">
					<span className="block truncate text-xs text-muted-foreground">{kind}</span>
					<span className="block truncate">{title}</span>
				</span>
			</div>
			<p className="flex items-center justify-between gap-2 border-t border-border/80 px-3.5 py-1 text-xs text-muted-foreground">
				<span className="truncate">{note}</span>
				{stat && (
					<span className="preview-step shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-500 tabular-nums" style={at(3100)}>
						{stat}
					</span>
				)}
			</p>
		</div>
	);
}

function Connector({ when, className }) {
	return <span className={cn("preview-step h-3 w-px shrink-0 bg-border", className)} style={at(when)} />;
}

function PanelAutomations() {
	return (
		<div className="flex h-full flex-col text-sm">
			<div className="flex h-14 shrink-0 items-center gap-3 border-b border-border/80 px-4 sm:px-5">
				<ChevronLeft className="size-4 text-muted-foreground" />
				<span className="font-medium">Welcome series</span>
				<span className="relative flex items-center gap-1.5 rounded-full border border-border/80 px-2 py-0.5 text-xs text-muted-foreground">
					<span className="size-1.5 rounded-full bg-muted-foreground" /> Off
					<span className="preview-step absolute inset-0 flex items-center justify-center gap-1.5 rounded-full bg-card text-emerald-500" style={at(2700)}>
						<span className="size-1.5 rounded-full bg-emerald-500" /> On
					</span>
				</span>
				<span className="ml-auto flex items-center gap-3">
					<span className="hidden items-center gap-1.5 text-muted-foreground sm:flex">
						<Users className="size-4" /> People
					</span>
					<span className="relative rounded-lg bg-foreground px-3 py-1.5 text-xs font-medium text-background">
						Turn on
						<span className="preview-step absolute inset-0 flex items-center justify-center rounded-lg border border-border/80 bg-card text-foreground" style={at(2700)}>
							Turn off
						</span>
					</span>
				</span>
			</div>
			<div className="flex flex-1 gap-5 overflow-hidden p-4 [background-image:radial-gradient(color-mix(in_oklab,var(--color-foreground)_10%,transparent)_1px,transparent_1px)] [background-size:22px_22px] sm:p-4">
				<div className="hidden h-fit w-44 shrink-0 flex-col gap-1 rounded-xl border border-border/80 bg-card p-2 lg:flex">
					{[
						[Mail, "Email"],
						[Clock, "Wait"],
						[Split, "Condition"],
					].map(([Icon, label]) => (
						<span key={label} className="flex items-center gap-3 rounded-lg px-2 py-2">
							<span className="flex size-8 items-center justify-center rounded-lg bg-muted">
								<Icon className="size-4" />
							</span>
							{label}
						</span>
					))}
				</div>
				<div className="mx-auto flex w-full max-w-md flex-col items-center">
					<FlowCard icon={UserPlus} kind="When someone" title="Joins the newsletter" note="Starts when you turn it on" when={0} stat="1,204 entered" />
					<Connector when={250} />
					<FlowCard icon={Mail} kind="Email 1 · right away" title="Welcome to The Growth Letter" note="Not sent yet" when={350} stat="68% opened" />
					<Connector when={650} />
					<span className="preview-step flex items-center gap-2 rounded-full border border-border/80 bg-card px-4 py-1" style={at(750)}>
						<Clock className="size-4 text-muted-foreground" /> Wait 2 days
					</span>
					<Connector when={1000} />
					<FlowCard icon={Split} kind="If they" title="Opened the welcome email" note="Nobody checked yet" when={1100} stat="802 yes · 402 no" />
					<div className="relative grid w-full grid-cols-2 gap-3">
						<span className="preview-step absolute top-3 right-1/4 left-1/4 h-px bg-border" style={at(1450)} />
						{[
							{ label: "Yes", when: 1650, kind: "Email 2 · 1 day later", title: "Your best three reads", stat: "79% opened" },
							{ label: "No", when: 1850, kind: "Email 2 · 1 day later", title: "In case you missed it", stat: "34% opened" },
						].map((branch) => (
							<div key={branch.label} className="flex flex-col items-center">
								<Connector when={1450} />
								<span className="preview-step rounded-full border border-border/80 bg-card px-2 py-0.5 text-[11px] text-muted-foreground" style={at(1450)}>
									{branch.label}
								</span>
								<Connector when={branch.when} className="h-2.5" />
								<FlowCard icon={Mail} kind={branch.kind} title={branch.title} note="Not sent yet" when={branch.when} stat={branch.stat} />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

const SCREENS = {
	write: { url: "app.mailasgo.com/campaigns/7c2e1a", nav: "Campaigns", Panel: PanelWrite },
	schedule: { url: "app.mailasgo.com/campaigns/7c2e1a", nav: "Campaigns", Panel: PanelSchedule },
	stats: { url: "app.mailasgo.com/", nav: "Overview", Panel: PanelStats },
	website: { url: "app.mailasgo.com/archive/growth", nav: null, Panel: PanelWebsite },
	automations: { url: "app.mailasgo.com/automations/welcome", nav: "Automations", Panel: PanelAutomations },
};
