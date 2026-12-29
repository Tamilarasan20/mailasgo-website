// Who runs MailAsGo, as the footer, Privacy and Terms name it. The brackets are gaps: tests/legal.test.mjs fails until they're filled,
// and these pages don't go live before that.
export const COMPANY = {
	name: "Orimo Retail Private Limited",
	address: "27/Azagaburi Nagar, Nambiyur 638458, Tamil Nadu, India",
	state: "Tamil Nadu",
	country: "India",
};

export const CONTACT_EMAIL = "hello@mailasgo.com";

// Change it with every change to the pages' text.
export const UPDATED_AT = "2026-12-29";

// Who handles data for MailAsGo, on the Privacy page. Add a company here before the app starts using it.
export const PROVIDERS = [
	["Railway", "Runs the app and its database"],
	["Vercel", "Hosts this website and the images you upload"],
	["Amazon Web Services", "Sends your emails, and reports deliveries, bounces and spam complaints"],
	["Resend", "Sends our own emails, like sign-in codes, alerts and MailAsGo News"],
	["Upstash", "Runs scheduled jobs and rate limits"],
	["OpenAI", "Checks newsletters for spam, scams and abuse before they go out"],
	["Dodo Payments", "Sells our credits and plans: takes payments, handles tax and sends receipts"],
	["Cloudflare", "Runs our own analytics for this website and the app"],
	["Google", "Signs you in when you choose Google, and reports spam rates for sending domains"],
];
