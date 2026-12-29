import { getLlmsText } from "@/lib/identity";
import { getSiteData } from "@/lib/site-data";

export const revalidate = 3600;

export async function GET() {
	return new Response(getLlmsText(await getSiteData()), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
