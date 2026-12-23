"use client";

import { useCallback, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, MapPin, Search, Users } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { events, type EventData } from "../../data/events";
import HomeContainer from "../home/home-container";
import JoinCta from "../home/join-cta";
import PageHero from "../home/page-hero";
import RsvpModal from "./rsvp-modal";

const PAGE_SIZE = 3;

const sortedEvents = [...events].sort((first, second) =>
	second.date.localeCompare(first.date),
);
const featuredEvent = events.find((event) => event.isFeatured) ?? events[0];

function getDateParts(date: string) {
	const [year, month, day] = date.split("-").map(Number);
	const parsed = new Date(Date.UTC(year, month - 1, day));

	return {
		weekday: new Intl.DateTimeFormat("en-US", {
			weekday: "short",
			timeZone: "UTC",
		}).format(parsed),
		day: String(day),
		monthYear: new Intl.DateTimeFormat("en-US", {
			month: "short",
			year: "numeric",
			timeZone: "UTC",
		}).format(parsed),
	};
}

function matchesQuery(event: EventData, normalizedQuery: string) {
	if (!normalizedQuery) return true;

	return [event.title, event.location, event.description].some((value) =>
		value.toLowerCase().includes(normalizedQuery),
	);
}

type EventCardProps = {
	event: EventData;
	variant: "featured" | "list";
	isAttending: boolean;
	onRsvp: (event: EventData) => void;
};

function EventCard({ event, variant, isAttending, onRsvp }: EventCardProps) {
	const { weekday, day, monthYear } = getDateParts(event.date);
	const isFeatured = variant === "featured";
	const attendingLabel = isAttending
		? "You're attending"
		: isFeatured
			? `${event.attendeeCount}+ attending`
			: "Attendance Open";

	return (
		<article
			className={cn(
				"flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-6",
				isFeatured &&
					"rounded-xl border border-border/70 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.12),0_8px_24px_rgba(0,0,0,0.12)] sm:p-5 lg:p-4",
			)}>
			<div className='flex w-full items-center gap-4 lg:w-1/2 lg:gap-2'>
				<div className='flex w-[30%] shrink-0 flex-col items-center justify-center gap-1 text-center'>
					<p className='font-sans text-[18px] font-medium text-text-primary sm:text-[20px] lg:text-[24px]'>
						{weekday}
					</p>
					<p className='font-sans text-[46px] font-semibold leading-none text-primary lg:text-[56px]'>
						{day}
					</p>
					<p className='font-sans text-[16px] font-medium text-text-primary sm:text-[18px] lg:text-[24px]'>
						{monthYear}
					</p>
				</div>

				<div className='relative h-[170px] flex-1 overflow-hidden rounded-xl sm:h-[220px] lg:h-[299px]'>
					<Image
						fill
						src={event.image}
						alt={event.title}
						sizes='(min-width: 1024px) 30vw, 60vw'
						className='object-cover'
					/>
				</div>
			</div>

			<div className='flex w-full flex-col items-start gap-3.5 lg:w-1/2 lg:gap-5 lg:px-2 lg:py-2'>
				<h3 className='font-sans text-[22px] font-semibold leading-snug text-text-primary lg:text-[26px]'>
					{event.title}
				</h3>

				<p className='flex items-start gap-2.5 font-sans text-[15px] leading-snug text-text-secondary lg:text-medium'>
					<MapPin
						aria-hidden='true'
						className='mt-0.5 size-4 shrink-0 lg:size-5'
					/>
					<span>{event.location}</span>
				</p>

				<p className='font-sans text-[14px] leading-relaxed text-text-primary lg:text-medium lg:leading-7'>
					{event.description}
				</p>

				<p
					className={cn(
						"flex items-center gap-2.5 font-sans text-[14px] text-text-secondary lg:text-medium",
						isAttending && "font-medium text-primary",
					)}>
					{isAttending ? (
						<Check aria-hidden='true' className='size-4 lg:size-[18px]' />
					) : (
						<Users aria-hidden='true' className='size-4 lg:size-[18px]' />
					)}
					{attendingLabel}
				</p>

				<div className='flex w-full items-center gap-3 pt-1 sm:gap-5'>
					<button
						type='button'
						onClick={() => onRsvp(event)}
						className={cn(
							"inline-flex h-[52px] flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 font-sans text-[16px] font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:flex-none sm:w-[171px] lg:h-[57px] lg:text-[18px]",
							isAttending && "gap-2",
						)}>
						{isAttending ? "Attending" : "RSVP"}
					</button>
					<Link
						href={`/events/${event.id}`}
						className='inline-flex h-[52px] flex-1 items-center justify-center rounded-xl border border-border bg-white px-4 font-sans text-[16px] font-semibold text-primary transition-colors hover:bg-neutral sm:flex-none sm:w-[171px] lg:h-[57px] lg:text-[18px]'>
						{isFeatured ? "View details" : "View Details"}
					</Link>
				</div>
			</div>
		</article>
	);
}

export default function EventsBrowser() {
	const [query, setQuery] = useState("");
	const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
	const [rsvpEvent, setRsvpEvent] = useState<EventData | null>(null);
	const [attendingIds, setAttendingIds] = useState<string[]>([]);

	const normalizedQuery = query.trim().toLowerCase();
	const matchingEvents = sortedEvents.filter((event) =>
		matchesQuery(event, normalizedQuery),
	);
	const visibleEvents = matchingEvents.slice(0, visibleCount);
	const hasMore = visibleCount < matchingEvents.length;
	const showFeatured = Boolean(featuredEvent) && !normalizedQuery;

	const closeRsvp = useCallback(() => setRsvpEvent(null), []);

	const handleRegistered = useCallback((eventId: string) => {
		setAttendingIds((current) =>
			current.includes(eventId) ? current : [...current, eventId],
		);
	}, []);

	const handleSearchSubmit = (formEvent: FormEvent<HTMLFormElement>) => {
		formEvent.preventDefault();
	};

	const clearSearch = () => {
		setQuery("");
		setVisibleCount(PAGE_SIZE);
	};

	return (
		<div className='min-h-screen bg-white'>
			<PageHero
				tag='Event'
				title={
					<>
						Gatherings That <br />
						Strengthen Our Mission
					</>
				}
				mobileTitle='Events'>
				<form
					role='search'
					onSubmit={handleSearchSubmit}
					className='mx-auto flex h-[62px] w-full max-w-[807px] items-center justify-between gap-2 rounded-xl border border-white px-4 sm:px-5 lg:h-[84px] lg:px-6'>
					<input
						type='text'
						name='query'
						value={query}
						onChange={(changeEvent) => {
							setQuery(changeEvent.target.value);
							setVisibleCount(PAGE_SIZE);
						}}
						placeholder='Search for events'
						aria-label='Search for events'
						className='min-w-0 flex-1 appearance-none border-0 bg-transparent p-1.5 font-sans text-[16px] text-white outline-none placeholder:text-white lg:text-[18px]'
					/>
					<button
						type='submit'
						aria-label='Search events'
						className='inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10'>
						<Search aria-hidden='true' size={27} />
					</button>
				</form>
			</PageHero>

			<main className='pb-2'>
				{showFeatured && featuredEvent ? (
					<section
						aria-labelledby='featured-events-heading'
						className='pt-10 lg:pt-12'>
						<HomeContainer>
							<h2
								id='featured-events-heading'
								className='font-sans text-[22px] font-semibold text-text-primary lg:text-[28px]'>
								Featured Events
							</h2>
							<div className='mt-4'>
								<EventCard
									event={featuredEvent}
									variant='featured'
									isAttending={attendingIds.includes(featuredEvent.id)}
									onRsvp={setRsvpEvent}
								/>
							</div>
						</HomeContainer>
					</section>
				) : null}

				<section
					aria-labelledby='upcoming-events-heading'
					className='pt-10 lg:pt-12'>
					<HomeContainer>
						<div className='rounded-xl border border-border/70 bg-white px-4 py-6 shadow-[0_1px_2px_rgba(0,0,0,0.12),0_8px_24px_rgba(0,0,0,0.12)] sm:px-6 lg:px-8 lg:py-7'>
							<div className='flex flex-wrap items-center justify-between gap-3'>
								<h2
									id='upcoming-events-heading'
									className='font-sans text-[22px] font-semibold text-text-primary lg:text-[28px]'>
									{normalizedQuery ? "Search Results" : "All Upcoming Events"}
								</h2>
								{normalizedQuery ? (
									<p className='font-sans text-small text-text-secondary'>
										{matchingEvents.length}{" "}
										{matchingEvents.length === 1 ? "event" : "events"} found
									</p>
								) : null}
							</div>

							{visibleEvents.length > 0 ? (
								<div className='mt-3 divide-y divide-border'>
									{visibleEvents.map((event) => (
										<div key={event.id} className='py-6 lg:py-7'>
											<EventCard
												event={event}
												variant='list'
												isAttending={attendingIds.includes(event.id)}
												onRsvp={setRsvpEvent}
											/>
										</div>
									))}
								</div>
							) : (
								<div className='flex flex-col items-center gap-3 py-14 text-center'>
									<span className='flex size-14 items-center justify-center rounded-full bg-neutral text-text-secondary'>
										<Search aria-hidden='true' size={26} />
									</span>
									<p className='font-sans text-[18px] font-semibold text-text-primary'>
										No events found
									</p>
									<p className='max-w-sm font-sans text-medium text-text-secondary'>
										Try a different event title, venue, or keyword.
									</p>
									<button
										type='button'
										onClick={clearSearch}
										className='mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 font-sans text-[15px] font-semibold text-white transition-colors hover:bg-primary/90'>
										Clear search
									</button>
								</div>
							)}

							{hasMore ? (
								<div className='mt-5 flex justify-center'>
									<button
										type='button'
										onClick={() =>
											setVisibleCount((count) =>
												Math.min(count + PAGE_SIZE, matchingEvents.length),
											)
										}
										className='inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 font-sans text-[15px] font-semibold text-white transition-colors hover:bg-primary/90'>
										Load more events
									</button>
								</div>
							) : null}
						</div>
					</HomeContainer>
				</section>

				<JoinCta />
			</main>

			{rsvpEvent ? (
				<RsvpModal
					event={rsvpEvent}
					onClose={closeRsvp}
					onRegistered={handleRegistered}
				/>
			) : null}
		</div>
	);
}
