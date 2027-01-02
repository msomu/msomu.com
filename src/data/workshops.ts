import { BOOKING_PATH, SITE_URL } from "./index.ts";

/** Everything on /workshops lives here, so the page and its markdown agree. */
export const WORKSHOPS_PATH = "/workshops";
export const WORKSHOP_EMAIL = "work@msomu.com";
export const WORKSHOP_TITLE = "Hands-on AI workshop for your team";
export const WORKSHOP_INTRO =
	"Your people already have AI tools. In half a day, I help them use those tools properly on the work they do every week.";

export const workshopSteps = [
	{
		title: "You see a real workflow",
		text: "I show how I build with AI agents, including where they go wrong.",
	},
	{
		title: "We work on your tasks",
		text: "People bring something they tried with AI that didn't come out right, and we fix it live.",
	},
	{
		title: "Each group leaves with something working",
		text: "It could be a reusable skill or a small automation.",
	},
] as const;

export const WORKSHOP_AUDIENCE =
	"Engineers and non-engineers can both join. A short form and a 30-minute call before the session keep the examples close to your work.";

export const workshopFormats = [
	{
		name: "Half day",
		time: "About 3 hours, or two 90-minute sessions",
		group: "Up to 50 people",
	},
	{
		name: "Full day",
		time: "About 6 hours",
		group: "Up to 50 people",
	},
] as const;

export const WORKSHOP_QUOTE =
	"Ask me for a quote. Tell me your team size and the format you want, and I'll send you the fee.";

export const workshopTerms = [
	"The fee includes the prep call, slides and a follow-up call two weeks later.",
	"GST is extra, and so are travel and stay outside Bengaluru.",
	"Half the fee books the date. The rest is due within 7 days after the workshop.",
] as const;

export const WORKSHOP_HOST =
	"I'm Somasundaram Mahesh, or Somu. I've built software for 10+ years, at Qube Cinema, Hotstar and AGI, Inc., where I was Founding AI Engineer. In October 2026, I ran two sessions for a company in Chennai.";

export const WORKSHOP_TALK_PATH = "/talks/the-harness-is-the-real-job";

export const WORKSHOP_BOOKING =
	"Send me your team size and two dates that suit you. We'll start with a short call to see if it's a good fit.";

export function workshopMailto(): string {
	const subject = encodeURIComponent("AI workshop for our team");
	const body = encodeURIComponent(
		"Hi Somu,\n\nCompany:\nTeam size:\nTwo dates that suit us:\nWhat we use AI for today:\n",
	);
	return `mailto:${WORKSHOP_EMAIL}?subject=${subject}&body=${body}`;
}

/** Markdown for /workshops. */
export function workshopsPageMarkdown(): string {
	return [
		`# ${WORKSHOP_TITLE}`,
		"",
		`> ${WORKSHOP_INTRO}`,
		"",
		"## What happens in the room",
		"",
		...workshopSteps.map(
			(step, index) => `${index + 1}. ${step.title}. ${step.text}`,
		),
		"",
		WORKSHOP_AUDIENCE,
		"",
		"## Formats",
		"",
		...workshopFormats.map(
			(format) => `- ${format.name}: ${format.time}. ${format.group}.`,
		),
		"",
		WORKSHOP_QUOTE,
		"",
		...workshopTerms.map((term) => `- ${term}`),
		"",
		"## Who runs it",
		"",
		WORKSHOP_HOST,
		"",
		`- A recent talk: ${SITE_URL}${WORKSHOP_TALK_PATH}`,
		"",
		"## Book a date",
		"",
		WORKSHOP_BOOKING,
		"",
		`- Email: ${WORKSHOP_EMAIL}`,
		`- Book a call: ${SITE_URL}${BOOKING_PATH}`,
		"",
	].join("\n");
}
