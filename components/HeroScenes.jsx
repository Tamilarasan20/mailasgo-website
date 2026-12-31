"use client";

import { useEffect, useState } from "react";
import { CalendarClock, Coins, Mail, MailCheck, MousePointerClick, UserPlus } from "lucide-react";
import Sky from "@/components/Sky";
import { Done, Flow, Tile, TileIcon } from "@/components/Tiles";
import { cn } from "@/lib/utils";

const SCENE_MS = 5500;

// The home page's first picture: three moments of the product, one sky each. They change on their own until someone picks.
export default function HeroScenes() {
	const [index, setIndex] = useState(0);
	const [playing, setPlaying] = useState(true);

	useEffect(() => {
		if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
		const timer = setTimeout(() => setIndex((current) => (current + 1) % SCENES.length), SCENE_MS);
		return () => clearTimeout(timer);
	}, [index, playing]);

	const { tone, Scene } = SCENES[index];
	return (
		<Sky tone={tone} className="flex h-[26rem] flex-col sm:h-[32rem]">
			<div aria-hidden key={index} className="flex min-h-0 flex-1 animate-enter items-center justify-center px-5 sm:px-10">
				<Scene />
			</div>
			<div className="flex justify-center pb-3">
				{SCENES.map(({ label }, dot) => (
					<button
						key={label}
						type="button"
						aria-label={`Show: ${label}`}
						aria-pressed={dot === index}
						onClick={() => {
							setPlaying(false);
							setIndex(dot);
						}}
						className="grid size-11 place-items-center"
					>
						<span className={cn("h-1.5 rounded-full bg-foreground transition-[width,opacity] duration-300", dot === index ? "w-6" : "w-1.5 opacity-45")} />
					</button>
				))}
			</div>
		</Sky>
	);
}

function SceneSend() {
	return (
		<Tile className="w-full max-w-sm rounded-3xl p-5">
			<div className="flex items-center gap-3">
				<TileIcon icon={Mail} isStrong />
				<span className="flex-1">
					<span className="block font-medium">Tuesday&apos;s issue</span>
					<span className="text-sm text-muted-foreground">The Growth Letter</span>
				</span>
				<Done>Sent</Done>
			</div>
			<div className="mt-5 flex h-28 items-end gap-1.5">
				{[18, 44, 92, 100, 78, 60, 46, 36, 30, 24, 20, 16].map((height, bar) => (
					<span key={bar} className={cn("flex-1 rounded-t-md", bar === 3 ? "bg-blue-500" : "bg-foreground/15")} style={{ height: `${height}%` }} />
				))}
			</div>
			<dl className="mt-5 grid grid-cols-3 border-t border-border pt-4">
				{[
					["10,482", "readers"],
					["46.2%", "opened"],
					["8.1%", "clicked"],
				].map(([value, label]) => (
					<div key={label} className="flex flex-col-reverse">
						<dt className="text-[13px] text-muted-foreground">{label}</dt>
						<dd className="font-display text-2xl font-[450] tracking-[-0.02em] tabular-nums">{value}</dd>
					</div>
				))}
			</dl>
		</Tile>
	);
}

function SceneCredits() {
	return (
		<Tile className="w-full max-w-sm rounded-3xl p-5">
			<div className="flex items-center gap-3">
				<TileIcon icon={Coins} isStrong />
				<span className="flex-1 font-medium">Email credits</span>
				<span className="text-sm text-muted-foreground">Never expire</span>
			</div>
			<p className="mt-6 font-display text-6xl font-[450] tracking-[-0.04em] tabular-nums">64,518</p>
			<p className="mt-1 text-sm text-muted-foreground">left of 75,000</p>
			<div className="mt-5 h-2 overflow-hidden rounded-full bg-foreground/10">
				<span className="block h-full w-[86%] rounded-full bg-foreground" />
			</div>
			<p className="mt-5 flex justify-between border-t border-border pt-4 text-sm">
				<span className="text-muted-foreground">Next month, if you don&apos;t send</span>
				<span className="font-medium">$0</span>
			</p>
		</Tile>
	);
}

function SceneWelcome() {
	return (
		<Flow
			className="w-full max-w-xs"
			steps={[
				[UserPlus, "Sofia joins", "From your website", "9:41"],
				[MailCheck, "Welcome email", "Your best issues", "9:41"],
				[CalendarClock, "Wait 2 days", "Then go on", "Thu"],
				[MousePointerClick, "Send the guide", "Only if she opened", "Thu"],
			]}
		/>
	);
}

const SCENES = [
	{ label: "an issue going out", tone: "day", Scene: SceneSend },
	{ label: "a welcome series", tone: "dusk", Scene: SceneWelcome },
	{ label: "your credits", tone: "night", Scene: SceneCredits },
];
