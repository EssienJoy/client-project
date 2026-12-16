"use client";

import { useEffect, useState } from "react";
import { Button } from "@/shared/components";
import { Container } from "@/shared/components";
import type { EventData } from "../data/events";
import { fetchEventsByView, type EventViewFilter } from "../lib/events";
import EventCard from "./event-card";

const EventView = () => {
	const [eventView, setEventView] = useState<EventViewFilter>("upcoming");
	const [events, setEvents] = useState<EventData[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	useEffect(() => {
		let isCurrentRequest = true;

		const loadEvents = async () => {
			try {
				const results = await fetchEventsByView(eventView);
				if (isCurrentRequest) {
					setEvents(results);
				}
			} catch (error) {
				if (isCurrentRequest) {
					setErrorMessage(
						error instanceof Error ? error.message : "Unable to load events.",
					);
				}
			} finally {
				if (isCurrentRequest) {
					setIsLoading(false);
				}
			}
		};

		void loadEvents();

		return () => {
			isCurrentRequest = false;
		};
	}, [eventView]);

	const handleFilter = (view: EventViewFilter) => {
		if (view === eventView) {
			return;
		}

		setIsLoading(true);
		setErrorMessage(null);
		setEventView(view);
	};

	const featuredEvents =
		eventView === "upcoming" ? events.filter((event) => event.isFeatured) : [];
	const otherEvents =
		eventView === "upcoming"
			? events.filter((event) => !event.isFeatured)
			: events;

	return (
		<>
			<section>
				<Container>
					<div className='flex items-center gap-9 p-2'>
						<Button
							aria-pressed={eventView === "upcoming"}
							className={
								eventView === "upcoming"
									? "border-0 border-b-2 border-[#0C56D0]"
									: undefined
							}
							onClick={() => handleFilter("upcoming")}
							variant='ghost'>
							Upcoming Events
						</Button>
						<Button
							aria-pressed={eventView === "past"}
							className={
								eventView === "past"
									? "border-0 border-b-2 border-[#0C56D0]"
									: undefined
							}
							onClick={() => handleFilter("past")}
							variant='ghost'>
							Past Events
						</Button>
					</div>
					{!isLoading && !errorMessage && featuredEvents.length > 0 && (
						<>
							<h3 className='mb-4 text-test-primary font-bold sm:font-semibold'>
								Featured Events
							</h3>
							{featuredEvents.map((event) => (
								<EventCard event={event} key={event.id} />
							))}
						</>
					)}
				</Container>
			</section>
			<section className=''>
				<Container>
					<h3 className='mb-4'>
						{eventView === "upcoming" ? "All Upcoming Events" : "Past Events"}
					</h3>
					<div className='space-y-4'>
						{isLoading ? (
							<p>Loading events...</p>
						) : errorMessage ? (
							<p role='alert'>{errorMessage}</p>
						) : (
							<>
								{otherEvents.map((event) => (
									<EventCard event={event} key={event.id} />
								))}
								{otherEvents.length === 0 && <p>No events to show.</p>}
							</>
						)}
					</div>
				</Container>
			</section>
		</>
	);
};

export default EventView;
