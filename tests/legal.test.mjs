import assert from "node:assert/strict";
import { test } from "node:test";
import { COMPANY, UPDATED_AT } from "../lib/legal.js";

test("Privacy and Terms name the company, with no gap left", () => {
	for (const [key, value] of Object.entries(COMPANY)) assert.doesNotMatch(value, /[[\]]/, `lib/legal.js: fill in COMPANY.${key}`);
	assert.ok(!Number.isNaN(Date.parse(UPDATED_AT)));
});
