import assert from "node:assert/strict";
import { test } from "node:test";
import { FACTS, LIMIT_GROUPS } from "../lib/limits.js";

const rows = Object.fromEntries(LIMIT_GROUPS.flatMap((group) => group.rows));

test("each limit is listed once, with a value or as included", () => {
	assert.equal(Object.keys(rows).length, LIMIT_GROUPS.flatMap((group) => group.rows).length);
	for (const [name, value] of Object.entries(rows)) assert.ok(value === true || value.length > 0, name);
});

test("the short list under the prices says the same as the table", () => {
	const facts = FACTS.map(({ text }) => text);
	const first = (name) => rows[name].split(" ")[0];
	assert.ok(facts.includes(`${rows.Contacts} contacts`));
	assert.ok(facts.includes(`${rows.Newsletters} newsletters`));
	assert.ok(facts.includes(`${first("Live automations")} live automations each`));
	assert.ok(facts.includes(`${first("Team")} people on each team`));
	assert.ok(facts.includes(`${rows["API keys"]} API keys, ${rows.Webhooks} webhooks`));
});
