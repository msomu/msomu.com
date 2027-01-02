import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	WORKSHOP_EMAIL,
	workshopFormats,
	workshopMailto,
	workshopsPageMarkdown,
} from "../src/data/workshops.ts";

describe("workshops page", () => {
	it("lists every format and how to book, without showing fees", () => {
		const body = workshopsPageMarkdown();
		for (const format of workshopFormats) {
			assert.ok(
				body.includes(`${format.name}: ${format.time}.`),
				`${format.name} is missing`,
			);
		}
		assert.ok(body.includes(WORKSHOP_EMAIL));
		assert.match(body, /\/book/);
		assert.doesNotMatch(body, /₹|\bRs\b|INR/);
	});

	it("opens an email to the workshop inbox with a subject", () => {
		const url = new URL(workshopMailto());
		assert.equal(url.pathname, WORKSHOP_EMAIL);
		assert.ok(url.searchParams.get("subject"));
	});
});
