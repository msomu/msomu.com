import { BOOKING_PATH, BOOKING_URL } from "../data/index.ts";

/** Temporary redirect, so the target can move to another booking tool later. */
export const BOOKING_REDIRECT_STATUS = 302;

/** Returns the booking page URL when the path is /book (with or without a trailing slash). */
export function bookingRedirect(pathname: string): string | null {
	const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
	return path.toLowerCase() === BOOKING_PATH ? BOOKING_URL : null;
}
