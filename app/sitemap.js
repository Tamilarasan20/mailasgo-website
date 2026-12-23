import { SITE_URL } from "@/lib/urls";

export default function sitemap() {
	return ["", "/open", "/privacy", "/terms"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
