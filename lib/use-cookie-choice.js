import { useEffect, useSyncExternalStore } from "react";
import { getChoiceCookie, getRemovedCookies, isAnalyticsAllowed } from "./cookie-choice.js";

const CHANGE_EVENT = "cookie-choice";

// null on the server, which doesn't read the answer.
export function useAnalyticsAllowed() {
	const isAllowed = useSyncExternalStore(subscribe, readIsAllowed, () => null);

	useEffect(() => {
		if (isAllowed === false) removeAnalyticsCookies();
	}, [isAllowed]);

	return isAllowed;
}

export function saveCookieChoice(isAllowed) {
	const wasAllowed = readIsAllowed();
	document.cookie = getChoiceCookie(isAllowed, window.location.hostname);
	// A script that runs can't be stopped, only left out of the next load.
	if (wasAllowed && !isAllowed) {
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

function readIsAllowed() {
	return isAnalyticsAllowed(document.cookie);
}

function removeAnalyticsCookies() {
	for (const cookie of getRemovedCookies(window.location.hostname)) document.cookie = cookie;
}
