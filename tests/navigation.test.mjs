import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { PRODUCT_GROUPS, PRODUCT_PAGES } from "../lib/navigation.js";

const links = PRODUCT_GROUPS.flatMap((group) => group.links);

test("every product in the menu leads to a page, and to a part of it that exists", async () => {
	for (const { href } of links) {
		const [path, id] = href.split("#");
		const page = await readFile(new URL(`../app${path}/page.js`, import.meta.url), "utf8");
		if (id) assert.ok(page.includes(`id="${id}"`), href);
	}
});

test("each product is listed once, and the footer has only whole pages", () => {
	assert.equal(new Set(links.map(({ href }) => href)).size, links.length);
	assert.deepEqual(PRODUCT_PAGES.map(({ href }) => href), ["/newsletters", "/contacts", "/migrate", "/automations", "/ai", "/open"]);
});
