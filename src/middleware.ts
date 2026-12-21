import { defineMiddleware } from "astro:middleware";
import { MARKDOWN_TYPE, negotiateAccept } from "./utils/accept.ts";
import { BOOKING_REDIRECT_STATUS, bookingRedirect } from "./utils/booking.ts";
import { resolvePageMarkdown } from "./utils/page-markdown.ts";
import {
	markdownAlternatePath,
	normalizeContentPath,
	safeRequestedPath,
	shouldNegotiate,
} from "./utils/paths.ts";
import {
	applyVaryAccept,
	markdownResponse,
	notAcceptableResponse,
} from "./utils/vary.ts";
import {
	WRITING_REDIRECT_STATUS,
	legacyWritingRedirect,
} from "./utils/writing-routes.ts";

function describedByLink(pathname: string): string {
	const alternate = markdownAlternatePath(pathname);
	return `<${alternate}>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"`;
}

export const onRequest = defineMiddleware(async (context, next) => {
	const pathname = context.url.pathname;

	// /book is the one link to share for booking a call.
	const bookingTarget = bookingRedirect(pathname);
	if (bookingTarget) {
		return context.redirect(bookingTarget, BOOKING_REDIRECT_STATUS);
	}

	// Writings moved from /writings/{id} to /{id}. Redirect before content
	// negotiation so /writings/{id}.md lands on /{id}.md, not on a 404 body.
	const legacyTarget = legacyWritingRedirect(pathname);
	if (legacyTarget) {
		return context.redirect(
			`${legacyTarget}${context.url.search}`,
			WRITING_REDIRECT_STATUS,
		);
	}

	const rewrittenFrom =
		pathname === "/404" ? context.url.searchParams.get("from") : null;
	context.locals.requestedPath = safeRequestedPath(rewrittenFrom, pathname);
	if (!shouldNegotiate(pathname)) {
		return next();
	}

	const { path, forceMarkdown } = normalizeContentPath(pathname);
	const accept = context.request.headers.get("accept");
	const negotiated = forceMarkdown
		? { kind: "type" as const, type: MARKDOWN_TYPE }
		: negotiateAccept(accept);

	if (negotiated.kind === "not_acceptable") {
		const page = await resolvePageMarkdown(path);
		if (!page.exists) {
			return markdownResponse(page.body, 404);
		}
		return notAcceptableResponse(negotiated.requested);
	}

	if (negotiated.type === MARKDOWN_TYPE) {
		const page = await resolvePageMarkdown(path);
		const response = markdownResponse(page.body, page.exists ? 200 : 404);
		response.headers.set("Link", describedByLink(path));
		return response;
	}

	const response = await next();
	const headers = new Headers(response.headers);
	applyVaryAccept(headers);
	if (!headers.has("Link")) {
		headers.set("Link", describedByLink(path));
	}
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
});
