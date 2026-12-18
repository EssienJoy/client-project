import StyledLink from "@/shared/components/ui/styled-link";
import type { EventData } from "../data/events";
import Image from "next/image";

type EventCardProps = {
	event: EventData;
};

const EventCard = ({ event }: EventCardProps) => {
	const eventDate = new Date(`${event.date}T00:00:00`);

	return (
		<article
			className='bg-white  font-inter 
		shadow-[0px_12px_32px_-4px_#2A343914] p-8 grid sm:grid-cols-2 rounded-xl  gap-6'>
			<div className='flex justify-between gap-5 text-black '>
				<time
					dateTime={event.date}
					className='flex flex-col gap-1 text-2xl leading-none
				font-medium'>
					<p className='text-2xl'>
						{new Intl.DateTimeFormat("en", { weekday: "short" }).format(
							eventDate,
						)}
					</p>
					<h1 className='text-primary'>
						{new Intl.DateTimeFormat("en", { day: "2-digit" }).format(
							eventDate,
						)}
					</h1>
					<p className='text-2xl'>
						{new Intl.DateTimeFormat("en", { month: "short" }).format(
							eventDate,
						)}
					</p>
					<p className='text-2xl'> {eventDate.getFullYear()}</p>
				</time>
				<div className='relative aspect-square md:grow md:aspect-4/3 md:h-[299px]'>
					<Image
						alt={event.title}
						src={event.image}
						fill
						className='object-cover absolute rounded-xl'
					/>
				</div>
			</div>
			<div className='flex flex-col gap-4 '>
				<p
					className='font-semibold font-inter text-black
				text-medium leading-none md:text-[1.75rem] md:w-1/2'>
					{event.title}
				</p>
				<p
					className='text-text-secondary 
					text-xs leading-none font-inter flex items-center
                gap-2'>
					<svg
						width='24'
						height='24'
						viewBox='0 0 24 24'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'>
						<path
							d='M16 10C16 7.79 14.21 6 12 6C9.79 6 8 7.79 8 10C8 12.21 9.79 14 12 14C14.21 14 16 12.21 16 10ZM10 10C10 8.9 10.9 8 12 8C13.1 8 14 8.9 14 10C14 11.1 13.1 12 12 12C10.9 12 10 11.1 10 10Z'
							fill='#64748B'
						/>
						<path
							d='M11.42 21.81C11.59 21.93 11.8 22 12 22C12.2 22 12.41 21.94 12.58 21.81C12.88 21.59 20.03 16.44 20 9.98999C20 5.57999 16.41 1.98999 12 1.98999C7.58997 1.98999 3.99997 5.57999 3.99997 9.98999C3.96997 16.43 11.12 21.59 11.42 21.81ZM12 3.99999C15.31 3.99999 18 6.68999 18 9.99999C18.02 14.44 13.61 18.43 12 19.74C10.39 18.43 5.97997 14.45 5.99997 9.99999C5.99997 6.68999 8.68997 3.99999 12 3.99999Z'
							fill='#64748B'
						/>
					</svg>
					{event.location}
				</p>
				<p
					className='
				text-small md:text-medium font-inter leading-6 text-black'>
					{event.description}
				</p>
				<p
					className='text-text-secondary
					text-small font-inter leading-none
					 flex items-center
                gap-2'>
					<svg
						width='15'
						height='12'
						viewBox='0 0 15 12'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'>
						<path
							d='M13.5 9C13.22 9 13 8.78 13 8.5C13 8.22 13.22 8 13.5 8C13.78 8 14 7.78 14 7.5C14 6.83696 13.7366 6.20107 13.2678 5.73223C12.7989 5.26339 12.163 5 11.5 5H10.5C10.22 5 10 4.78 10 4.5C10 4.22 10.22 4 10.5 4C11.33 4 12 3.33 12 2.5C12 1.67 11.33 1 10.5 1C10.22 1 10 0.78 10 0.5C10 0.22 10.22 0 10.5 0C11.163 0 11.7989 0.263392 12.2678 0.732233C12.7366 1.20107 13 1.83696 13 2.5C13 3.12 12.78 3.68 12.4 4.12C13.89 4.52 15 5.88 15 7.5C15 8.33 14.33 9 13.5 9ZM1.5 9C0.67 9 0 8.33 0 7.5C0 5.88 1.1 4.52 2.6 4.12C2.23 3.68 2 3.12 2 2.5C2 1.83696 2.26339 1.20107 2.73223 0.732233C3.20107 0.263392 3.83696 0 4.5 0C4.78 0 5 0.22 5 0.5C5 0.78 4.78 1 4.5 1C3.67 1 3 1.67 3 2.5C3 3.33 3.67 4 4.5 4C4.78 4 5 4.22 5 4.5C5 4.78 4.78 5 4.5 5H3.5C2.83696 5 2.20107 5.26339 1.73223 5.73223C1.26339 6.20107 1 6.83696 1 7.5C1 7.78 1.22 8 1.5 8C1.78 8 2 8.22 2 8.5C2 8.78 1.78 9 1.5 9ZM10.5 12H4.5C3.67 12 3 11.33 3 10.5V9.5C3 7.57 4.57 6 6.5 6H8.5C10.43 6 12 7.57 12 9.5V10.5C12 11.33 11.33 12 10.5 12ZM6.5 7C5.83696 7 5.20107 7.26339 4.73223 7.73223C4.26339 8.20107 4 8.83696 4 9.5V10.5C4 10.78 4.22 11 4.5 11H10.5C10.78 11 11 10.78 11 10.5V9.5C11 8.83696 10.7366 8.20107 10.2678 7.73223C9.79893 7.26339 9.16304 7 8.5 7H6.5Z'
							fill='#64748B'
						/>
					</svg>
					{event.attendeeCount.toLocaleString()} attending
				</p>
				<div className='grid grid-cols-2 gap-4'>
					<StyledLink className=' text-white' href='#'>
						Rsvp
					</StyledLink>
					<StyledLink
						className='grow'
						variant='outline'
						href={`/events/${event.id}`}>
						View details
					</StyledLink>
				</div>
			</div>
		</article>
	);
};

export default EventCard;
