import assert from "node:assert/strict";
import { test } from "node:test";
import { getChoiceCookie, getRemovedCookies, readAnalyticsState } from "../lib/cookie-choice.js";

test("visitors from the EU and the UK are asked before any analytics, others aren't", () => {
	for (const zone of ["Europe/London", "Europe/Paris", "Asia/Nicosia", "Atlantic/Canary", "Indian/Reunion", "UTC", undefined]) {
		assert.equal(readAnalyticsState("theme=dark", zone), "ask", zone);
	}
	for (const zone of ["America/New_York", "Asia/Calcutta", "Australia/Sydney"]) assert.equal(readAnalyticsState("", zone), "on", zone);
});

test("an answer counts everywhere, and anything but yes is no", () => {
	assert.equal(readAnalyticsState("a=1; ml_choice=yes", "Europe/Paris"), "on");
	assert.equal(readAnalyticsState("ml_choice=no; a=1", "America/New_York"), "off");
	assert.equal(readAnalyticsState("ml_choice=", "America/New_York"), "off");
});

test("one answer covers the website and the app, and no removes the analytics' cookies", () => {
	for (const host of ["mailasgo.com", "app.mailasgo.com"]) assert.match(getChoiceCookie(false, host), /^ml_choice=no;.*; domain=\.mailasgo\.com$/);
	for (const host of ["localhost", "notmailasgo.com"]) assert.doesNotMatch(getChoiceCookie(true, host), /domain/);
	const removed = getRemovedCookies("app.mailasgo.com");
	for (const name of ["ml_vid", "ml_sid", "ml_goals"]) {
		assert.equal(removed.filter((cookie) => cookie.startsWith(`${name}=; path=/; max-age=0`)).length, 2);
	}
});
