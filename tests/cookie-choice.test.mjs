import assert from "node:assert/strict";
import { test } from "node:test";
import { getChoiceCookie, getRemovedCookies, isAnalyticsAllowed } from "../lib/cookie-choice.js";

test("the analytics runs until a visitor says no", () => {
	for (const cookies of ["", "theme=dark", "a=1; ml_choice=yes"]) assert.equal(isAnalyticsAllowed(cookies), true, cookies);
	assert.equal(isAnalyticsAllowed("ml_choice=no; a=1"), false);
});

test("one answer covers the website and the app, and no removes the analytics' cookies", () => {
	for (const host of ["mailasgo.com", "app.mailasgo.com"]) assert.match(getChoiceCookie(false, host), /^ml_choice=no;.*; domain=\.mailasgo\.com$/);
	for (const host of ["localhost", "notmailasgo.com"]) assert.doesNotMatch(getChoiceCookie(true, host), /domain/);
	const removed = getRemovedCookies("app.mailasgo.com");
	for (const name of ["ml_vid", "ml_sid", "ml_goals"]) {
		assert.equal(removed.filter((cookie) => cookie.startsWith(`${name}=; path=/; max-age=0`)).length, 2);
	}
});
