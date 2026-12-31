import { Check, Clock } from "lucide-react";
import { Tile } from "@/components/Tiles";
import { cn } from "@/lib/utils";

export const AGENTS = [
	["ChatGPT", "/logos/agents/chatgpt.svg"],
	["Claude", "/logos/agents/claude.svg"],
	["Cursor", "/logos/agents/cursor.svg"],
	["Codex", "/logos/agents/codex.svg"],
	["Grok", "/logos/agents/grok.svg"],
];

export function AgentLogos({ className, size = 36 }) {
	return (
		<ul className={cn("flex items-center gap-2.5", className)}>
			{AGENTS.map(([name, src]) => (
				<li key={name} title={name}>
					{/* eslint-disable-next-line @next/next/no-img-element -- small static logos */}
					<img src={src} alt={name} width={size} height={size} style={{ width: size, height: size }} />
				</li>
			))}
		</ul>
	);
}

// A conversation: what you ask on the right, the tools the assistant runs on the left.
export function Ask({ children }) {
	return <p className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-lg bg-foreground px-4 py-2.5 text-[15px] text-background">{children}</p>;
}

// isWaiting: held until the person approves it.
export function Tool({ name, result, isWaiting = false }) {
	return (
		<Tile className="flex w-fit max-w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm">
			<code className="truncate font-mono text-[13px]">{name}</code>
			<span className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
				{isWaiting ? <Clock className="size-3.5" /> : <Check className="size-3.5 text-emerald-500" strokeWidth={3} />}
				{result}
			</span>
		</Tile>
	);
}

// MailAsGo holds the send until the person clicks.
export function ApprovalCard({ title = "Tuesday's issue", text = "To 10,482 readers, Tuesday at 8:00", className }) {
	return (
		<Tile className={cn("w-full max-w-sm rounded-3xl p-5", className)}>
			<p className="text-[13px] text-muted-foreground">Waiting for your approval</p>
			<p className="mt-2 text-lg font-medium">{title}</p>
			<p className="text-[15px] text-muted-foreground">{text}</p>
			<div className="mt-5 grid grid-cols-2 gap-2 text-center text-sm font-medium">
				<span className="pill-soft rounded-full py-2.5">Decline</span>
				<span className="pill-solid rounded-full py-2.5">Approve</span>
			</div>
		</Tile>
	);
}
