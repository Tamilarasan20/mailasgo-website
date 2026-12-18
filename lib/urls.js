// The app, on Railway: sign-in, the dashboard, billing, the help center and the docs.
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://mailasgo-production.up.railway.app").replace(/\/+$/, "");

// This website. On Vercel it follows the project's production domain, so connecting mailasgo.com needs no setting.
const VERCEL_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.SITE_URL || (VERCEL_HOST ? `https://${VERCEL_HOST}` : "http://localhost:3000")).replace(/\/+$/, "");

export const SOURCE_URL = "https://github.com/Tamilarasan20/mailasgo-website";

const APP_PATH = /^\/(signin|help|docs|billing)(?=$|[/?#])/;

// "/signin" -> the app's address for it. Null for this website's own pages.
export function getAppHref(href) {
	return APP_PATH.test(href) ? `${APP_URL}${href}` : null;
}
