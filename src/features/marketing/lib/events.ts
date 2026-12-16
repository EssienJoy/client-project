import { events } from "../data/events";

export type EventViewFilter = "upcoming" | "past";

const getDateKey = (date: Date) =>
	`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
		date.getDate(),
	).padStart(2, "0")}`;

export async function fetchEventsByView(view: EventViewFilter) {
	const today = getDateKey(new Date());
	return events
		.filter((event) =>
			view === "upcoming" ? event.date >= today : event.date < today,
		)
		.sort((first, second) =>
			view === "upcoming"
				? first.date.localeCompare(second.date)
				: second.date.localeCompare(first.date),
		);
}
