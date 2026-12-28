"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const FAILED = "Couldn't sign you up. Try again in a minute.";

// Signs up for our own newsletter (lib/newsletter.js). The app checks the address and emails the link that confirms it.
export default function FormNews({ news }) {
	const [state, setState] = useState({ status: "idle", message: "" });

	async function subscribe(event) {
		event.preventDefault();
		const { email, website } = Object.fromEntries(new FormData(event.currentTarget));
		setState({ status: "sending", message: "" });
		try {
			const response = await fetch(news.action, {
				method: "POST",
				headers: { "Content-Type": "application/json", Accept: "application/json" },
				body: JSON.stringify({ email, website }),
			});
			const answer = await response.json();
			if (!response.ok || answer.error) return setState({ status: "error", message: answer.error || FAILED });
			setState({ status: "done", message: answer.pending ? `Check ${email} for our email, and click its link to confirm.` : "You're signed up." });
		} catch {
			setState({ status: "error", message: FAILED });
		}
	}

	return (
		<section aria-labelledby="news-title" className="mb-12 grid gap-6 border-b border-border/60 pb-12 md:grid-cols-2 md:items-start">
			<div>
				<h2 id="news-title" className="font-medium">
					{news.name}
				</h2>
				<p className="mt-1.5 max-w-md text-sm text-pretty text-muted-foreground">
					{news.about}, {news.frequency}. We email you a link first, and you only join once you click it. Unsubscribe anytime.
				</p>
			</div>
			<div>
				{state.status !== "done" && (
					<form onSubmit={subscribe} className="flex gap-2">
						<label htmlFor="news-email" className="sr-only">
							Your email
						</label>
						<input
							id="news-email"
							name="email"
							type="email"
							required
							maxLength={254}
							autoComplete="email"
							placeholder="you@example.com"
							aria-describedby="news-status"
							className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-sm"
						/>
						{/* People never see this field; bots fill in every input they find. */}
						<input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
						<Button type="submit" className="h-9" disabled={state.status === "sending"}>
							{state.status === "sending" ? "Signing up…" : "Subscribe"}
						</Button>
					</form>
				)}
				<p id="news-status" role="status" className={state.status === "error" ? "mt-2 text-sm text-destructive" : "mt-2 text-sm"}>
					{state.message}
				</p>
			</div>
		</section>
	);
}
