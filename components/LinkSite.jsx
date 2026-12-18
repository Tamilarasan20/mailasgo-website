import Link from "next/link";
import { getAppHref } from "@/lib/urls";

// A link to this website's pages, or to the app's, written the same way: /signin, /help, /docs and /billing are the app's.
export default function LinkSite({ href, ...props }) {
	const appHref = getAppHref(href);
	return appHref ? <a href={appHref} {...props} /> : <Link href={href} {...props} />;
}
