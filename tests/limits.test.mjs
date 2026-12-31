import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { LIMIT_GROUPS, getFacts, getFreePlan, getTier } from "../lib/limits.js";
import { getQuestions } from "../lib/questions.js";

const SNAPSHOT = JSON.parse(await readFile(new URL("../lib/site-data.json", import.meta.url), "utf8"));
const { plans } = SNAPSHOT;
const ALL_ROWS = LIMIT_GROUPS.flatMap((group) => group.rows);
const readRows = (tier) => Object.fromEntries(ALL_ROWS.map(([name, value]) => [name, typeof value === "function" ? value(tier) : value]));

const PACK = { emails: "1,000,000" };
const SMALL_PLAN = { emails: "200,000", monthly: true };
const BIG_PLAN = { emails: "500,000", monthly: true };

test("each limit is listed once, with a value or as included, for every plan", () => {
	for (const offer of [PACK, SMALL_PLAN, BIG_PLAN]) {
		for (const limits of [plans, undefined]) {
			const rows = readRows(getTier(limits, offer));
			assert.equal(Object.keys(rows).length, ALL_ROWS.length);
			for (const [name, value] of Object.entries(rows)) assert.ok(value === true || value.length > 0, name);
		}
	}
});

test("credits and smaller plans are Starter, plans from 500,000 emails Growth", () => {
	assert.equal(getTier(plans, PACK).id, "starter");
	assert.equal(getTier(plans, SMALL_PLAN).id, "starter");
	assert.equal(getTier(plans, BIG_PLAN).id, "growth");
});

test("the short list under the prices says the same as the table", () => {
	for (const limits of [plans, undefined]) {
		const rows = readRows(getTier(limits, PACK));
		const facts = getFacts(limits).map(({ text }) => text);
		assert.ok(facts.includes(`${rows.Contacts} contacts`));
		assert.ok(facts.includes(`${rows.Newsletters} newsletters`));
		assert.ok(facts.includes(`${rows["Live automations"].split(" ")[0]} live automations each`));
		assert.ok(facts.includes(rows.Team));
		assert.ok(facts.includes(`${rows["API keys"]} API keys, ${rows.Webhooks} webhooks`));
	}
});

test("the Free plan and its contacts are named only while the app has one", () => {
	const free = getFreePlan(plans);
	assert.match(getQuestions(SNAPSHOT).limit[1], new RegExp(free.contacts));
	assert.match(getQuestions(SNAPSHOT).trial[1], new RegExp(`${free.emails} emails a month`));
	const off = { ...SNAPSHOT, plans: undefined };
	assert.equal(getFreePlan(off.plans), null);
	assert.doesNotMatch(getQuestions(off).limit[1], /Free plan/);
	assert.doesNotMatch(getQuestions(off).trial[1], /Free plan/);
});
