import { EventCard, Hero } from "@/features/marketing/components";
import { Container } from "@/shared/components";
import StyledLink from "@/shared/components/ui/styled-link";
import Image from "next/image";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/shared/components";

const page = () => {
	return (
		<>
			<Hero>
				<div
					className='max-w-3xl 
                flex flex-col items-center gap-8'>
					<h3
						className='text-neutral border-border
                        flex items-center gap-5 border border-solid rounded-xl
                    px-8 py-2'>
						<span className='bg-neutral w-5 h-5 rounded-full'></span>
						Events
					</h3>
					<h1 id='hero-heading' className='text-center'>
						Gatherings That Strengthen Our Mission
					</h1>

					<InputGroup className='max-w-xl py-6 mx-auto'>
						<InputGroupInput placeholder='Search for members' />
						<InputGroupAddon align='inline-end'>
							<svg
								width='29'
								height='29'
								viewBox='0 0 29 29'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'>
								<path
									d='M13 5.5C17.1421 5.5 20.5 8.85787 20.5 13M21.4882 21.4823L28 28M25 13C25 19.6275 19.6275 25 13 25C6.37258 25 1 19.6275 1 13C1 6.37258 6.37258 1 13 1C19.6275 1 25 6.37258 25 13Z'
									strokeWidth='2'
									strokeLinecap='round'
									strokeLinejoin='round'
									stroke='#F8FAFC'
								/>
							</svg>
						</InputGroupAddon>
					</InputGroup>
				</div>
			</Hero>
			<main>
				<section>
					<Container>
						<h3 className='mb-4'>Featured Events</h3>
						<EventCard />
					</Container>
				</section>
				<section className='my-10'>
					<Container>
						<h3 className='mb-4'>All Upcoming Events</h3>
						<div className='space-y-4'>
							<EventCard />
							<EventCard />
							<EventCard />
						</div>
					</Container>
				</section>
				<section className='my-6'>
					<Container className='flex   gap-5'>
						<div className='w-1/2 space-y-6'>
							<h1>Be Accounted For</h1>
							<h3>
								Attendance is not just recorded — it reflects commitment,
								discipline, and participation in the mission.
							</h3>
							<StyledLink href='/' size='lg'>
								Confirm participation
							</StyledLink>
						</div>
						<div className='relative h-[373px] w-1/2 '>
							<Image
								alt='Confirm Application'
								src='/images/event2.jpg'
								fill
								className='object-cover absolute rounded-2xl'
							/>
						</div>
					</Container>
				</section>
			</main>
		</>
	);
};

export default page;
