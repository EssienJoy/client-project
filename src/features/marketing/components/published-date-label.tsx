"use client";

import { useEffect, useState } from "react";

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

export default function PublishedDateLabel({
	date,
	dateTime,
}: PublishedDateLabelProps) {
	const [label, setLabel] = useState(date);

	useEffect(() => {
		setLabel(getPublishedDateLabel(date, dateTime));
	}, [date, dateTime]);

	return label;
}
