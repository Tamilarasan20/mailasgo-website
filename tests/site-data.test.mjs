import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { getComparisons } from "../lib/comparisons.js";
import { splitOffers } from "../lib/offers.js";
import { getQuestions } from "../lib/questions.js";
import { formatDeliveryRate, formatSmallPercent } from "../lib/format.js";
import { readSiteData } from "../lib/site-data-rules.js";
import { APP_URL, getAppHref } from "../lib/urls.js";

const SNAPSHOT = JSON.parse(await readFile(new URL("../lib/site-data.json", import.meta.url), "utf8"));

test("the snapshot is complete, and every checkout link goes to the app", () => {
	const { packs, stats } = readSiteData(SNAPSHOT, APP_URL);
	assert.equal(stats, null);
	for (const pack of packs) {
		assert.ok(pack.href.startsWith(`${APP_URL}/billing/`), pack.href);
		for (const period of Object.values(pack.periods ?? {})) assert.ok(period === null || period.href.startsWith(`${APP_URL}/billing/`));
	}
});

test("monthly plans lead once the app sells one as small as the smallest pack, not before", () => {
	const today = readSiteData(SNAPSHOT, APP_URL);
	assert.equal(today.monthlyFrom, null);
	assert.equal(getQuestions(today).monthly, null);

	const large = { ...SNAPSHOT.packs[0], key: "2m", emails: "2,000,000", price: "$349", monthly: true };
	const small = { ...large, key: "20k", emails: "20,000", price: "$10" };
	const { once } = splitOffers(SNAPSHOT.packs);
	const onlyLarge = readSiteData({ ...SNAPSHOT, packs: [...once, large] }, APP_URL);
	assert.equal(onlyLarge.monthlyFrom, null);
	assert.match(getQuestions(onlyLarge).monthly[1], /millions of emails a month.*2,000,000 emails for \$349/);

	const later = readSiteData({ ...SNAPSHOT, packs: [...once, small, large] }, APP_URL);
	assert.equal(later.monthlyFrom.price, "$10");
	assert.match(getQuestions(later).monthly[1], /from \$10 for 20,000 emails a month/);
	assert.match(getQuestions(later).trial[1], /\$10 a month/);
});

test("an incomplete answer is refused rather than shown without a price", () => {
	assert.throws(() => readSiteData(null, APP_URL));
	assert.throws(() => readSiteData({ ...SNAPSHOT, fromPrice: undefined }, APP_URL), /fromPrice/);
	assert.throws(() => readSiteData({ ...SNAPSHOT, packs: [] }, APP_URL), /packs/);
});

test("the app's paths lead to the app, and this site's stay here", () => {
	assert.equal(getAppHref("/signin"), `${APP_URL}/signin`);
	assert.equal(getAppHref("/help/warm-up"), `${APP_URL}/help/warm-up`);
	assert.equal(getAppHref("/open"), null);
	assert.equal(getAppHref("/#pricing"), null);
	assert.equal(getAppHref("/helpful"), null);
});

test("the headline's savings, and rates that never read better than they are", () => {
	assert.deepEqual(
		getComparisons(75).map(({ name, saving }) => [name, saving]),
		[
			["beehiiv", 85],
			["Mailchimp", 83],
			["Ghost", 74],
		]
	);
	assert.equal(formatDeliveryRate(0.99999), "99.9%");
	assert.equal(formatSmallPercent(0.00009), "0.009%");
});
