"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "@/components/LinkSite";
import { Button } from "@/components/ui/button";
import { saveCookieChoice, useAnalyticsState } from "@/lib/use-cookie-choice";

const OPEN_EVENT = "cookie-choice-open";

// The analytics, once this visitor may be counted, and the question where it has to be asked first. Privacy
// (app/privacy) says what it collects.
export default function CookieChoice() {
	const state = useAnalyticsState();
	const [isReopened, setIsReopened] = useState(false);

	useEffect(() => {
		const open = () => setIsReopened(true);
		window.addEventListener(OPEN_EVENT, open);
		return () => window.removeEventListener(OPEN_EVENT, open);
	}, []);

	function choose(isAllowed) {
		setIsReopened(false);
		saveCookieChoice(isAllowed);
	}

	return (
		<>
			{state === "on" && (
				<Script
					defer
					data-website-id="0l2q3b422c0i4q1j"
					src="https://minilytics.loraloop.workers.dev/js/script.js"
					strategy="afterInteractive"
				/>
			)}
			{(state === "ask" || isReopened) && (
				<section
					aria-label="Cookies"
					className="fixed inset-x-4 bottom-4 z-40 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 text-sm text-card-foreground shadow-lg sm:right-auto sm:max-w-sm"
				>
					<p className="text-pretty">
						Can we use cookies to see how people use MailAsGo? It helps us make it better. We have no ads.{" "}
						<Link href="/privacy#cookies" className="underline underline-offset-4">
							Read more
						</Link>
					</p>
					<div className="grid grid-cols-2 gap-2">
						<Button variant="outline" onClick={() => choose(false)}>
							No
						</Button>
						<Button variant="outline" onClick={() => choose(true)}>
							Yes
						</Button>
					</div>
				</section>
			)}
		</>
	);
}

// Changing the answer is as easy as giving it: this is in the footer of every page.
export function ButtonCookieChoice() {
	return (
		<Button variant="ghost" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
			Cookies
		</Button>
	);
}
