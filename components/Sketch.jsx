import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const line = "h-2 rounded-full bg-foreground/12";

// The small gray drawing on a quiet card. kind: "stack" an icon on a pile, "list" rows with one picked, "steps" a line of
// dots with the first ones done.
export default function Sketch({ icon: Icon, kind = "stack" }) {
	if (kind === "list")
		return (
			<div className="flex w-44 flex-col gap-2">
				{[0, 1, 2].map((row) => (
					<span key={row} className={cn("flex h-9 items-center gap-2.5 rounded-xl px-3", row === 1 ? "tile" : "bg-foreground/[0.04]")}>
						{row === 1 ? <Icon className="size-4" /> : <span className="size-4 rounded-full bg-foreground/12" />}
						<span className={cn(line, row === 0 ? "w-20" : row === 1 ? "w-24 bg-foreground/30" : "w-14")} />
					</span>
				))}
			</div>
		);
	if (kind === "steps")
		return (
			<div className="flex w-52 items-center">
				{[0, 1, 2].map((step) => (
					<span key={step} className={cn("flex items-center", step > 0 && "flex-1")}>
						{step > 0 && <span className="h-px flex-1 bg-foreground/25" />}
						<span className={cn("grid size-12 place-items-center rounded-full", step === 1 ? "tile rounded-full" : "bg-foreground/[0.06] text-muted-foreground")}>
							{step === 1 ? <Icon className="size-5" /> : step === 0 ? <Check className="size-4" /> : <span className="size-2 rounded-full bg-foreground/25" />}
						</span>
					</span>
				))}
			</div>
		);
	return (
		<div className="relative grid size-24 place-items-center">
			<span className="absolute inset-0 -rotate-12 rounded-3xl bg-foreground/[0.04]" />
			<span className="absolute inset-1 rotate-6 rounded-3xl bg-foreground/[0.06]" />
			<span className="tile relative grid size-18 place-items-center">
				<Icon className="size-7" strokeWidth={1.6} />
			</span>
		</div>
	);
}
