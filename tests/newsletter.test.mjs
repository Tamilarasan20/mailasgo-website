import assert from "node:assert/strict";
import { test } from "node:test";
import { getNews } from "../lib/newsletter.js";

const FORM_ID = "6b2b48428da4808e78764d6a";

test("the signup form shows only with its form and how often the newsletter goes out", () => {
	const news = getNews(FORM_ID, " once a month ");
	assert.equal(news.frequency, "once a month");
	assert.match(news.action, /^https:\/\/[^/]+\/api\/embed\/6b2b48428da4808e78764d6a$/);
	assert.equal(getNews(FORM_ID, ""), null);
	assert.equal(getNews("", "once a month"), null);
	assert.equal(getNews("../signin", "once a month"), null);
	assert.equal(getNews(undefined, undefined), null);
});
