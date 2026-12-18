import { SITE_URL } from "@/lib/urls";

export default function sitemap() {
	return ["", "/open"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
