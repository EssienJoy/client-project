import type { Metadata } from "next";

import EventsBrowser from "@/features/marketing/components/events/events-browser";

export const metadata: Metadata = {
	title: "Events - Ambassadors Chaplain Corps",
	description:
		"Explore upcoming events and activities organized by the Ambassadors Chaplain Corps.",
	keywords: [
		"events",
		"ambassadors",
		"chaplain",
		"corps",
		"activities",
		"community",
	],
};

export default function EventsPage() {
	return <EventsBrowser />;
}
