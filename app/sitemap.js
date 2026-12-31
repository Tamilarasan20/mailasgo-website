import { SITE_URL } from "@/lib/urls";

const PAGES = ["", "/pricing", "/newsletters", "/automations", "/contacts", "/ai", "/integrations", "/migrate", "/compare", "/open", "/about", "/privacy", "/terms"];

export default function sitemap() {
	return PAGES.map((path) => ({ url: `${SITE_URL}${path}` }));
}
