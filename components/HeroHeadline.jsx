"use client";

import { useEffect, useState } from "react";

// The landing page's headline: how much cheaper MailAsGo is than each platform in lib/comparisons.js, one at a
// time, the saving on a highlight and the platform's logo beside its name. Screen readers get the whole sentence once;
// with reduced motion it stays on the first.
export default function HeroHeadline({ comparisons }) {
	const [index, setIndex] = useState(0);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
		const timer = setInterval(() => setIndex((current) => (current + 1) % comparisons.length), 2600);
		return () => clearInterval(timer);
	}, [comparisons.length]);

	const { name, saving, logo } = comparisons[index];
	const best = Math.max(...comparisons.map((comparison) => comparison.saving));

	return (
		<h1 className="font-display text-[2.2rem] leading-[1.08] font-[500] tracking-[-0.035em] sm:text-6xl lg:text-[4.5rem]">
			<span className="whitespace-nowrap">Pay-as-you-go</span> newsletters
			<span className="sr-only">
				{" "}
				up to {best}% cheaper than {comparisons.map((comparison) => comparison.name).join(", ")}
			</span>
			<span aria-hidden className="block">
				<span key={name} className="inline-flex animate-enter flex-wrap items-center justify-center gap-x-[0.25em] md:flex-nowrap md:whitespace-nowrap">
					<span className="whitespace-nowrap">
						<span className="bg-[linear-gradient(transparent_60%,color-mix(in_oklab,var(--color-foreground)_16%,transparent)_60%)] px-[0.04em]">{saving}% cheaper</span> than
					</span>
					<span className="inline-flex items-center gap-[0.22em] whitespace-nowrap">
						{/* eslint-disable-next-line @next/next/no-img-element -- a small static logo, sized in em with the headline */}
						<img src={logo} alt="" width={64} height={64} className="size-[0.82em] rounded-[0.22em] object-cover shadow-[0_0.04em_0.12em_rgb(0_0_0/0.3)]" />
						{name}
					</span>
				</span>
			</span>
		</h1>
	);
}
