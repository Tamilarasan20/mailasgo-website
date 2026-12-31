import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { PRODUCT_LINKS, PRODUCT_PAGES, PRODUCTS } from "../lib/navigation.js";

test("every product in the menu leads to a page, and to a part of it that exists", async () => {
	// The docs are the app's.
	for (const { href } of PRODUCT_LINKS.filter((link) => !link.href.startsWith("/docs"))) {
		const [path, id] = href.split("#");
		const page = await readFile(new URL(`../app${path}/page.js`, import.meta.url), "utf8");
		if (id) assert.ok(page.includes(`id="${id}"`), href);
	}
});

test("each product is listed once, and the footer has only whole pages", () => {
	assert.equal(new Set(PRODUCT_LINKS.map(({ href }) => href)).size, PRODUCT_LINKS.length);
	assert.deepEqual(PRODUCT_PAGES.map(({ href }) => href), ["/newsletters", "/open", "/automations", "/contacts", "/migrate", "/integrations", "/ai"]);
});

test("only what isn't ready says Soon", () => {
	const soon = PRODUCTS.flat().filter(({ href }) => !href);
	assert.deepEqual(soon.map(({ label }) => label), ["WhatsApp", "Push", "Live chat"]);
});
