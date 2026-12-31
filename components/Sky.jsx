import { cn } from "@/lib/utils";

// The big colored panel behind a piece of the product: day for newsletters, dusk for automations, dawn for contacts,
// night for agents and money.
export default function Sky({ tone = "day", className, children, ...props }) {
	return (
		<div className={cn("sky", `sky-${tone}`, className)} {...props}>
			{children}
		</div>
	);
}
