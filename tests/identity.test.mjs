import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getLlmsText, getSiteSchema } from "../lib/identity.js";

const SNAPSHOT = JSON.parse(await readFile(new URL("../lib/site-data.json", import.meta.url), "utf8"));

test("structured data offers only the one-time packs, with plain number prices", () => {
	const { offers } = getSiteSchema(SNAPSHOT)["@graph"].find((item) => item["@type"] === "SoftwareApplication");
	assert.equal(offers.length, SNAPSHOT.packs.filter((pack) => !pack.monthly).length);
	for (const offer of offers) assert.match(offer.price, /^\d+(\.\d+)?$/);
});

test("llms.txt says which plans are monthly, and that MailAsGo isn't Mailgo", () => {
	const packs = [...SNAPSHOT.packs, { ...SNAPSHOT.packs[0], key: "2m", emails: "2,000,000", price: "$349", monthly: true }];
	const text = getLlmsText({ ...SNAPSHOT, packs });
	for (const pack of packs) assert.equal(text.includes(`${pack.emails} emails a month: ${pack.price} a month`), Boolean(pack.monthly));
	assert.match(text, /Mailgo \(mailgo\.ai\) is a cold email tool/);
});
