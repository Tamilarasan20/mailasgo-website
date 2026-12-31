"use client";

import { useEffect, useState } from "react";

// The home page's headline, its second half going through the platforms compared: "85% cheaper than beehiiv".
// comparisons: from lib/comparisons.js. Someone who asked for less motion keeps the first one, and a screen reader
// hears one steady sentence instead of the changes. monthlyPrice: the smallest plan's, once monthly plans lead.
export default function HeroHeadline({ comparisons, monthlyPrice }) {
	const [index, setIndex] = useState(0);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
		const timer = setInterval(() => setIndex((current) => (current + 1) % comparisons.length), 2600);
		return () => clearInterval(timer);
	}, [comparisons.length]);

	const { name, saving, logo } = comparisons[index];
	const best = Math.max(...comparisons.map((comparison) => comparison.saving));

	return (
		<h1 className="display-1">
			{monthlyPrice ? (
				<>
					Newsletters from <span className="whitespace-nowrap">{monthlyPrice} a month</span>
				</>
			) : (
				<>
					<span className="whitespace-nowrap">Pay-as-you-go</span> newsletters
				</>
			)}
			<span className="sr-only">
				{" "}
				up to {best}% cheaper than {comparisons.map((comparison) => comparison.name).join(", ")}
			</span>
			<span aria-hidden className="block text-muted-foreground">
				{saving}% cheaper than{" "}
				<span key={name} className="inline-flex animate-enter items-center gap-[0.18em] whitespace-nowrap text-foreground">
					{/* eslint-disable-next-line @next/next/no-img-element -- a small static logo, sized in em with the headline */}
					<img src={logo} alt="" width={64} height={64} className="size-[0.78em] rounded-[0.2em] object-cover" />
					{name}
				</span>
			</span>
		</h1>
	);
}
