"use client";

import { useSyncExternalStore } from "react";

type PublishedDateLabelProps = {
	date: string;
	dateTime: string;
};

function getPublishedDateLabel(date: string, dateTime: string) {
	const publishedDate = new Date(dateTime);
	const now = new Date();
	const publishedDay = Date.UTC(
		publishedDate.getUTCFullYear(),
		publishedDate.getUTCMonth(),
		publishedDate.getUTCDate(),
	);
	const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
	const daysSincePublished = Math.floor(
		(today - publishedDay) / (1000 * 60 * 60 * 24),
	);

	if (daysSincePublished === 0) return "Today";
	if (daysSincePublished === 1) return "Yesterday";

	return date;
}

const subscribe = () => () => {};

export default function PublishedDateLabel({
	date,
	dateTime,
}: PublishedDateLabelProps) {
	return useSyncExternalStore(
		subscribe,
		() => getPublishedDateLabel(date, dateTime),
		() => date,
	);
}
