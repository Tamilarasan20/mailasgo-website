"use client";

import { useRef, useState } from "react";
import { CalendarClock, CreditCard, Flag, HeartHandshake, Mail, MailCheck, MousePointerClick, Newspaper, PartyPopper, Send, ShoppingCart, Timer, UserPlus, Users, Zap } from "lucide-react";
import Sky from "@/components/Sky";
import { Flow, Phone, PhoneEmail, TileRow } from "@/components/Tiles";
import { cn } from "@/lib/utils";

// "What do you want to send?": a job per tab, each with the steps it takes, the email it sends and how it ends.
export default function JobTabs() {
	const [index, setIndex] = useState(0);
	const tabs = useRef([]);
	const { tone, steps, email, result } = JOBS[index];

	function pick(next) {
		const target = (next + JOBS.length) % JOBS.length;
		setIndex(target);
		tabs.current[target]?.focus();
	}

	return (
		<div>
			<div
				role="tablist"
				aria-label="What do you want to send?"
				onKeyDown={(event) => {
					if (event.key === "ArrowRight") pick(index + 1);
					if (event.key === "ArrowLeft") pick(index - 1);
				}}
				className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
			>
				{JOBS.map(({ label, icon: Icon }, tab) => (
					<button
						key={label}
						ref={(node) => {
							tabs.current[tab] = node;
						}}
						type="button"
						role="tab"
						id={`job-${tab}`}
						aria-selected={tab === index}
						aria-controls="job-panel"
						tabIndex={tab === index ? 0 : -1}
						onClick={() => setIndex(tab)}
						className={cn(
							"flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-[15px] font-medium whitespace-nowrap transition-colors",
							tab === index ? "pill-soft" : "text-muted-foreground hover:text-foreground"
						)}
					>
						<Icon aria-hidden className="size-4" />
						{label}
					</button>
				))}
			</div>
			<div id="job-panel" role="tabpanel" aria-labelledby={`job-${index}`} className="mt-6">
				<Sky tone={tone} className="px-5 pt-8 sm:px-10 lg:pt-14">
					<div key={index} className="grid animate-enter items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
						<Flow steps={steps} className="mx-auto w-full max-w-xs" />
						<Phone from={email.from} time={email.time} className="mx-auto h-[27rem] overflow-hidden lg:h-[29rem]">
							<PhoneEmail {...email} />
						</Phone>
						<TileRow icon={result[0]} title={result[1]} text={result[2]} isStrong className="mx-auto w-full max-w-xs max-lg:order-first" />
					</div>
				</Sky>
			</div>
		</div>
	);
}

const JOBS = [
	{
		label: "Send this week's issue",
		icon: Newspaper,
		tone: "day",
		steps: [
			[Newspaper, "Issue written", "Growing a list for free", "7:40"],
			[MailCheck, "Test in your inbox", "Looks right on a phone", "7:52"],
			[Send, "Sent", "Most engaged first", "8:00"],
		],
		email: { from: "The Growth Letter", time: "8:00", image: "/landing/issue-list.jpg", title: "Growing a list without paying for it", text: "Three things that brought me my first 1,000 readers.", button: "Read online" },
		result: [Users, "4,843 readers opened", "46.2% of 10,482"],
	},
	{
		label: "Welcome new readers",
		icon: UserPlus,
		tone: "dusk",
		steps: [
			[UserPlus, "Sofia joins", "And confirms by email", "9:41"],
			[Mail, "Welcome email", "Goes out at once", "9:42"],
			[Timer, "Wait 2 days", "Then your best issues", "Thu"],
		],
		email: { from: "The Growth Letter", time: "9:42", image: "/landing/issue-welcome.jpg", title: "Welcome, Sofia", text: "One email a week. Start with the three issues readers liked most.", button: "See the best issues" },
		result: [MousePointerClick, "Sofia clicked", "She reads on from day one"],
	},
	{
		label: "Win readers back",
		icon: HeartHandshake,
		tone: "dawn",
		steps: [
			[Users, "Marc stopped opening", "For a while now", "Mon"],
			[Mail, "Last-chance email", "Stay or go?", "Tue"],
			[Timer, "Wait 7 days", "No click? They leave", "Tue"],
		],
		email: { from: "The Growth Letter", time: "10:15", icon: HeartHandshake, title: "Still want these, Marc?", text: "You haven't opened one in a while. Click to stay on the list.", button: "Keep me on the list" },
		result: [HeartHandshake, "Marc stays", "And your list stays healthy"],
	},
	{
		label: "Launch something",
		icon: PartyPopper,
		tone: "day",
		steps: [
			[Users, "Pick a segment", "Best readers", "2,316"],
			[CalendarClock, "Scheduled", "In any time zone", "9:00"],
			[Send, "Sent", "Then to everyone else", "9:00"],
		],
		email: { from: "The Growth Letter", time: "9:00", image: "/landing/issue-writing.jpg", title: "The course is open", text: "Five lessons on writing a newsletter people finish.", button: "See the course" },
		result: [MousePointerClick, "312 clicked the link", "The report says who"],
	},
	{
		label: "Bring back a cart",
		icon: ShoppingCart,
		tone: "dusk",
		steps: [
			[Zap, "cart.updated", "Sent by your shop", "9:02"],
			[Timer, "Wait 4 hours", "Stops if she orders", "13:02"],
			[Mail, "Reminder", "With what's in the cart", "13:02"],
		],
		email: { from: "Marlow Coffee", time: "13:02", image: "/landing/issue-cafe.jpg", title: "You left something", text: "Coffee beans, 1 kg. Still in your cart, still in stock.", button: "Go to your cart" },
		result: [Flag, "order.completed", "Goal reached, no second email"],
	},
	{
		label: "Fix a failed payment",
		icon: CreditCard,
		tone: "dusk",
		steps: [
			[Zap, "payment.failed", "Sent by your app", "8:30"],
			[Mail, "Email with a link", "To update the card", "8:30"],
			[Timer, "Wait 3 days", "Then one more", "Fri"],
		],
		email: { from: "Lantern", time: "8:31", icon: CreditCard, title: "Your payment didn't go through", text: "Update your card and nothing changes. It takes a minute.", button: "Update card" },
		result: [Flag, "payment.succeeded", "The reminders stop there"],
	},
];
