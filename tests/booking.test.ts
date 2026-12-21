import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BOOKING_URL } from "../src/data/index.ts";
import { connectPageMarkdown } from "../src/utils/connect-page.ts";
import { bookingRedirect } from "../src/utils/booking.ts";

describe("booking link", () => {
	it("redirects /book to the booking page", () => {
		assert.equal(bookingRedirect("/book"), BOOKING_URL);
		assert.equal(bookingRedirect("/book/"), BOOKING_URL);
		assert.equal(bookingRedirect("/Book"), BOOKING_URL);
	});

	it("leaves other paths alone", () => {
		assert.equal(bookingRedirect("/"), null);
		assert.equal(bookingRedirect("/books"), null);
		assert.equal(bookingRedirect("/book/extra"), null);
	});

	it("lists the booking link on /connect", () => {
		assert.match(connectPageMarkdown(), /msomu\.com\/book/);
	});
});
