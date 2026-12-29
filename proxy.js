import { NextResponse } from "next/server";

const CRAWLER_PATTERN =
	/bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|chatgpt-user|claude-user|perplexity|bytespider/i;
const REQUEST_TIMEOUT_MS = 5_000;

// Crawlers don't run the analytics script (app/layout.js), so the server reports them, after the response.
export function proxy(request, event) {
	const userAgent = request.headers.get("user-agent") ?? "";
	const key = process.env.MINILYTICS_API_KEY;
	if (key && CRAWLER_PATTERN.test(userAgent)) {
		event.waitUntil(
			fetch("https://minilytics.loraloop.workers.dev/api/v1/bots", {
				method: "POST",
				headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
				body: JSON.stringify({ url: request.url, user_agent: userAgent }),
				signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
			}).catch(() => {})
		);
	}
	return NextResponse.next();
}

export const config = {
	matcher: ["/((?!_next/|.*\\.(?:png|svg|jpg|webp|ico|woff2)$).*)"],
};
