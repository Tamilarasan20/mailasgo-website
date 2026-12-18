import "server-only";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { readSiteData } from "@/lib/site-data-rules";
import SNAPSHOT from "@/lib/site-data.json";
import { APP_URL } from "@/lib/urls";

const REFRESH_SECONDS = 3600;
const WAIT_MS = 5000;

// Prices, sending limits and delivery numbers, from the app (its app/api/site/route.js), so this site never says another
// price than checkout. When the app doesn't answer, a build uses the snapshot in the repo; on the running site the error
// makes Next.js keep the page it already has.
export async function getSiteData() {
	try {
		const response = await fetch(`${APP_URL}/api/site`, { next: { revalidate: REFRESH_SECONDS }, signal: AbortSignal.timeout(WAIT_MS) });
		if (!response.ok) throw new Error(`the app answered ${response.status}`);
		return readSiteData(await response.json(), APP_URL);
	} catch (error) {
		if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;
		console.warn(`[site-data] using the snapshot: ${error.message}`);
		return readSiteData(SNAPSHOT, APP_URL);
	}
}
