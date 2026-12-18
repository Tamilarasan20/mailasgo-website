import { APP_URL } from "./lib/urls.js";

const CONTENT_SECURITY_POLICY = ["frame-ancestors 'none'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "script-src-attr 'none'"].join("; ");

const SECURITY_HEADERS = [
	{ key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
	{ key: "X-Frame-Options", value: "DENY" },
	{ key: "X-Content-Type-Options", value: "nosniff" },
	{ key: "Referrer-Policy", value: "strict-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
	poweredByHeader: false,
	async headers() {
		return [{ source: "/:path*", headers: SECURITY_HEADERS }];
	},
	// The app's pages, for anyone who types their address on the website. Links here go to the app directly (LinkSite).
	async redirects() {
		return ["/signin", "/help/:path*", "/docs/:path*", "/billing/:path*"].map((source) => ({ source, destination: `${APP_URL}${source}`, permanent: false }));
	},
};

export default nextConfig;
