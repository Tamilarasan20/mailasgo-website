import { APP_URL } from "./urls.js";

// MailAsGo News, our own newsletter, sent with MailAsGo. The footer's signup form shows once both settings are there: the ID
// of its signup form in the app, turned on and open to any site, and how often it goes out, like "once a month".
export function getNews(formId = process.env.NEXT_PUBLIC_NEWS_FORM_ID, frequency = process.env.NEXT_PUBLIC_NEWS_FREQUENCY) {
	const often = frequency?.trim();
	if (!/^[a-f0-9]{24}$/i.test(formId ?? "") || !often) return null;
	return { name: "MailAsGo News", about: "Tips and updates for people who send newsletters", frequency: often, action: `${APP_URL}/api/embed/${formId}` };
}
