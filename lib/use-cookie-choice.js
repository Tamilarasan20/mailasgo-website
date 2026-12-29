import { useEffect, useSyncExternalStore } from "react";
import { getChoiceCookie, getRemovedCookies, readAnalyticsState } from "./cookie-choice.js";

const CHANGE_EVENT = "cookie-choice";

// "on", "off" or "ask" (cookie-choice.js), and null on the server, which doesn't know the browser.
export function useAnalyticsState() {
	const state = useSyncExternalStore(subscribe, readState, () => null);

	useEffect(() => {
		if (state === "ask" || state === "off") removeAnalyticsCookies();
	}, [state]);

	return state;
}

export function saveCookieChoice(isAllowed) {
	const wasOn = readState() === "on";
	document.cookie = getChoiceCookie(isAllowed, window.location.hostname);
	// A script that runs can't be stopped, only left out of the next load.
	if (wasOn && !isAllowed) {
		removeAnalyticsCookies();
		window.location.reload();
		return;
	}
	window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange) {
	window.addEventListener(CHANGE_EVENT, onChange);
	return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

function readState() {
	return readAnalyticsState(document.cookie, Intl.DateTimeFormat().resolvedOptions().timeZone);
}

function removeAnalyticsCookies() {
	for (const cookie of getRemovedCookies(window.location.hostname)) document.cookie = cookie;
}
