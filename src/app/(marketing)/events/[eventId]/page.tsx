import { Users } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Hero } from "@/features/marketing/components";
import Container from "@/shared/components/container";
import StyledLink from "@/shared/components/ui/styled-link";
import { events } from "@/features/marketing/data/events";

type EventPageProps = {
	params: Promise<{ eventId: string }>;
};

export function generateStaticParams() {
	return events.map((event) => ({ eventId: event.id }));
}

export default async function EventDetailsPage({ params }: EventPageProps) {
	const { eventId } = await params;
	const event = events.find((item) => item.id === eventId);

	if (!event) {
		notFound();
	}

	const eventDate = new Date(`${event.date}T00:00:00`);
	const formattedDate = new Intl.DateTimeFormat("en", {
		dateStyle: "full",
	}).format(eventDate);
	const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
		event.location,
	)}&output=embed`;
	return (
		<>
			<Hero>
				<div
					className='grid place-items-center
				 '>
					<h1
						id='hero-heading'
						className='text-center
					sm:max-w-3xl w-full py-9'>
						{event.title}
					</h1>
				</div>
			</Hero>
			<section className='py-6'>
				<Container className='flex flex-col gap-8'>
					<section
						className='grid gap-8 
					bg-white
					lg:grid-cols-2 rounded-xl overflow-hidden'>
						<div
							className='relative flex min-h-[26rem] p-4
						items-end bg-linear-to-t from-black/60 to-transparent '>
							<Image
								alt={event.title}
								src={event.image}
								fill
								className='object-cover'
							/>
							<div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10' />
							<div
								className='relative z-10 font-inter
							 flex flex-col items-start gap-2 p-2 text-white '>
								<span
									className='rounded-full uppercase bg-[#2563EB] 
								px-3 py-1 text-[0.65rem] font-bold tracking-[1px] leading-4 font-inter'>
									{event.isFeatured ? "Flagship Event" : "Community Event"}
								</span>
								<p className=' text-4xl font-semibold leading-11.25'>
									{event.title}
								</p>
								<div className='flex gap-6'>
									<p className='flex items-center gap-2'>
										<svg
											width='15'
											height='17'
											viewBox='0 0 15 17'
											fill='none'
											xmlns='http://www.w3.org/2000/svg'>
											<path
												d='M1.66667 16.6667C1.20833 16.6667 0.815972 16.5035 0.489583 16.1771C0.163194 15.8507 0 15.4583 0 15V3.33333C0 2.875 0.163194 2.48264 0.489583 2.15625C0.815972 1.82986 1.20833 1.66667 1.66667 1.66667H2.5V0H4.16667V1.66667H10.8333V0H12.5V1.66667H13.3333C13.7917 1.66667 14.184 1.82986 14.5104 2.15625C14.8368 2.48264 15 2.875 15 3.33333V15C15 15.4583 14.8368 15.8507 14.5104 16.1771C14.184 16.5035 13.7917 16.6667 13.3333 16.6667H1.66667V16.6667M1.66667 15H13.3333V15V15V6.66667H1.66667V15V15V15V15M1.66667 5H13.3333V3.33333V3.33333V3.33333H1.66667V3.33333V3.33333V5V5M1.66667 5V3.33333V3.33333V3.33333V3.33333V3.33333V3.33333V5V5V5M7.5 10C7.26389 10 7.06597 9.92014 6.90625 9.76042C6.74653 9.60069 6.66667 9.40278 6.66667 9.16667C6.66667 8.93056 6.74653 8.73264 6.90625 8.57292C7.06597 8.41319 7.26389 8.33333 7.5 8.33333C7.73611 8.33333 7.93403 8.41319 8.09375 8.57292C8.25347 8.73264 8.33333 8.93056 8.33333 9.16667C8.33333 9.40278 8.25347 9.60069 8.09375 9.76042C7.93403 9.92014 7.73611 10 7.5 10V10M4.16667 10C3.93056 10 3.73264 9.92014 3.57292 9.76042C3.41319 9.60069 3.33333 9.40278 3.33333 9.16667C3.33333 8.93056 3.41319 8.73264 3.57292 8.57292C3.73264 8.41319 3.93056 8.33333 4.16667 8.33333C4.40278 8.33333 4.60069 8.41319 4.76042 8.57292C4.92014 8.73264 5 8.93056 5 9.16667C5 9.40278 4.92014 9.60069 4.76042 9.76042C4.60069 9.92014 4.40278 10 4.16667 10V10M10.8333 10C10.5972 10 10.3993 9.92014 10.2396 9.76042C10.0799 9.60069 10 9.40278 10 9.16667C10 8.93056 10.0799 8.73264 10.2396 8.57292C10.3993 8.41319 10.5972 8.33333 10.8333 8.33333C11.0694 8.33333 11.2674 8.41319 11.4271 8.57292C11.5868 8.73264 11.6667 8.93056 11.6667 9.16667C11.6667 9.40278 11.5868 9.60069 11.4271 9.76042C11.2674 9.92014 11.0694 10 10.8333 10V10M7.5 13.3333C7.26389 13.3333 7.06597 13.2535 6.90625 13.0938C6.74653 12.934 6.66667 12.7361 6.66667 12.5C6.66667 12.2639 6.74653 12.066 6.90625 11.9062C7.06597 11.7465 7.26389 11.6667 7.5 11.6667C7.73611 11.6667 7.93403 11.7465 8.09375 11.9062C8.25347 12.066 8.33333 12.2639 8.33333 12.5C8.33333 12.7361 8.25347 12.934 8.09375 13.0938C7.93403 13.2535 7.73611 13.3333 7.5 13.3333V13.3333M4.16667 13.3333C3.93056 13.3333 3.73264 13.2535 3.57292 13.0938C3.41319 12.934 3.33333 12.7361 3.33333 12.5C3.33333 12.2639 3.41319 12.066 3.57292 11.9062C3.73264 11.7465 3.93056 11.6667 4.16667 11.6667C4.40278 11.6667 4.60069 11.7465 4.76042 11.9062C4.92014 12.066 5 12.2639 5 12.5C5 12.7361 4.92014 12.934 4.76042 13.0938C4.60069 13.2535 4.40278 13.3333 4.16667 13.3333V13.3333M10.8333 13.3333C10.5972 13.3333 10.3993 13.2535 10.2396 13.0938C10.0799 12.934 10 12.7361 10 12.5C10 12.2639 10.0799 12.066 10.2396 11.9062C10.3993 11.7465 10.5972 11.6667 10.8333 11.6667C11.0694 11.6667 11.2674 11.7465 11.4271 11.9062C11.5868 12.066 11.6667 12.2639 11.6667 12.5C11.6667 12.7361 11.5868 12.934 11.4271 13.0938C11.2674 13.2535 11.0694 13.3333 10.8333 13.3333V13.3333'
												fill='white'
												fill-opacity='0.9'
											/>
										</svg>

										<time
											className='text-medium leading-6 font-inter font-bold'
											dateTime={event.date}>
											{formattedDate}
										</time>
									</p>
									<p
										className='text-medium 
												flex items-center gap-2 leading-6 font-inter font-bold'>
										<svg
											width='14'
											height='17'
											viewBox='0 0 14 17'
											fill='none'
											xmlns='http://www.w3.org/2000/svg'>
											<path
												d='M6.66667 8.33333C7.125 8.33333 7.51736 8.17014 7.84375 7.84375C8.17014 7.51736 8.33333 7.125 8.33333 6.66667C8.33333 6.20833 8.17014 5.81597 7.84375 5.48958C7.51736 5.16319 7.125 5 6.66667 5C6.20833 5 5.81597 5.16319 5.48958 5.48958C5.16319 5.81597 5 6.20833 5 6.66667C5 7.125 5.16319 7.51736 5.48958 7.84375C5.81597 8.17014 6.20833 8.33333 6.66667 8.33333V8.33333M6.66667 14.4583C8.36111 12.9028 9.61806 11.4896 10.4375 10.2188C11.2569 8.94792 11.6667 7.81944 11.6667 6.83333C11.6667 5.31944 11.184 4.07986 10.2188 3.11458C9.25347 2.14931 8.06944 1.66667 6.66667 1.66667C5.26389 1.66667 4.07986 2.14931 3.11458 3.11458C2.14931 4.07986 1.66667 5.31944 1.66667 6.83333C1.66667 7.81944 2.07639 8.94792 2.89583 10.2188C3.71528 11.4896 4.97222 12.9028 6.66667 14.4583V14.4583M6.66667 16.6667C4.43056 14.7639 2.76042 12.9965 1.65625 11.3646C0.552083 9.73264 0 8.22222 0 6.83333C0 4.75 0.670139 3.09028 2.01042 1.85417C3.35069 0.618055 4.90278 0 6.66667 0C8.43056 0 9.98264 0.618055 11.3229 1.85417C12.6632 3.09028 13.3333 4.75 13.3333 6.83333C13.3333 8.22222 12.7812 9.73264 11.6771 11.3646C10.5729 12.9965 8.90278 14.7639 6.66667 16.6667V16.6667M6.66667 6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667'
												fill='white'
												fill-opacity='0.9'
											/>
										</svg>

										{event.location}
									</p>
								</div>
							</div>
						</div>

						<aside
							id='rsvp'
							className='flex flex-col items-start justify-center gap-6 rounded-xl
							 p-6  sm:p-8'>
							<div>
								<p
									className='relative flex items-center gap-2 text-[#64748B]
								text-[0.625rem] before:w-[40px] before:absolute before:-top-2
								before:left-0 before:h-[2px]
								 before:bg-[#0C56D0] '>
									<Users aria-hidden='true' className='size-5' />
									Attendance status
								</p>
								<div>
									<p
										className='text-3xl font-extrabold text-[#0C56D0]
									leading-10.75 tracking-[-0.72px]'>
										{event.attendeeCount.toLocaleString()}+
									</p>
									<p className='mt-2 text-[#64748B] text-medium leading-6'>
										Attending from top firms
									</p>
								</div>
							</div>
							<StyledLink
								edges='lg'
								size='lg'
								className='text-white w-1/2 font-bold 
								font-inter leading-[24px]'
								href='/register'>
								RSVP Now
							</StyledLink>
						</aside>
					</section>

					<section className='grid grid-cols-1 gap-8 lg:grid-cols-12 lg:grid-rows-[repeat(4,auto)]'>
						<div
							className='rounded-2xl  p-6 bg-white 
						lg:col-span-8 lg:row-start-1 lg:row-end-3 sm:p-8'>
							<p className='mb-4 text-2xl  font-semibold'>About the event</p>
							<p className='leading-7 font-inter text-medium text-text-secondary'>
								{event.about ?? event.description}
							</p>
							<ul
								className='mt-6 grid gap-3 text-[#0F172A]
							text-medium font-bold leading-6 sm:grid-cols-3'>
								<li className='flex items-center gap-3 rounded-xl bg-[#F8FAFC] p-4'>
									<svg
										width='20'
										height='20'
										viewBox='0 0 20 20'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'>
										<path
											d='M3 20V15.7C2.05 14.8333 1.3125 13.8208 0.7875 12.6625C0.2625 11.5042 0 10.2833 0 9C0 6.5 0.875 4.375 2.625 2.625C4.375 0.875 6.5 0 9 0C11.0833 0 12.9292 0.6125 14.5375 1.8375C16.1458 3.0625 17.1917 4.65833 17.675 6.625L18.975 11.75C19.0583 12.0667 19 12.3542 18.8 12.6125C18.6 12.8708 18.3333 13 18 13H16V16C16 16.55 15.8042 17.0208 15.4125 17.4125C15.0208 17.8042 14.55 18 14 18H12V20H10V16H14V16V16V11H16.7L15.75 7.125C15.3667 5.60833 14.55 4.375 13.3 3.425C12.05 2.475 10.6167 2 9 2C7.06667 2 5.41667 2.675 4.05 4.025C2.68333 5.375 2 7.01667 2 8.95C2 9.95 2.20417 10.9 2.6125 11.8C3.02083 12.7 3.6 13.5 4.35 14.2L5 14.8V20H3V20M9.35 11V11V11V11V11V11V11V11V11V11V11V11V11V11V11V11V11V11M8 13H10L10.15 11.75C10.2833 11.7 10.4042 11.6417 10.5125 11.575C10.6208 11.5083 10.7167 11.4333 10.8 11.35L11.95 11.85L12.95 10.15L11.95 9.4C11.9833 9.26667 12 9.13333 12 9C12 8.86667 11.9833 8.73333 11.95 8.6L12.95 7.85L11.95 6.15L10.8 6.65C10.7167 6.56667 10.6208 6.49167 10.5125 6.425C10.4042 6.35833 10.2833 6.3 10.15 6.25L10 5H8L7.85 6.25C7.71667 6.3 7.59583 6.35833 7.4875 6.425C7.37917 6.49167 7.28333 6.56667 7.2 6.65L6.05 6.15L5.05 7.85L6.05 8.6C6.01667 8.73333 6 8.86667 6 9C6 9.13333 6.01667 9.26667 6.05 9.4L5.05 10.15L6.05 11.85L7.2 11.35C7.28333 11.4333 7.37917 11.5083 7.4875 11.575C7.59583 11.6417 7.71667 11.7 7.85 11.75L8 13V13M9 10.5C8.58333 10.5 8.22917 10.3542 7.9375 10.0625C7.64583 9.77083 7.5 9.41667 7.5 9C7.5 8.58333 7.64583 8.22917 7.9375 7.9375C8.22917 7.64583 8.58333 7.5 9 7.5C9.41667 7.5 9.77083 7.64583 10.0625 7.9375C10.3542 8.22917 10.5 8.58333 10.5 9C10.5 9.41667 10.3542 9.77083 10.0625 10.0625C9.77083 10.3542 9.41667 10.5 9 10.5V10.5'
											fill='#0040A2'
										/>
									</svg>

									<span className='font-medium'>12+ AI Workshops</span>
								</li>
								<li className='flex items-center gap-3 rounded-xl bg-[#F8FAFC] p-4'>
									<svg
										width='24'
										height='23'
										viewBox='0 0 24 23'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'>
										<path
											d='M6 23C5.16667 23 4.45833 22.7083 3.875 22.125C3.29167 21.5417 3 20.8333 3 20C3 19.1667 3.29167 18.4583 3.875 17.875C4.45833 17.2917 5.16667 17 6 17C6.23333 17 6.45 17.025 6.65 17.075C6.85 17.125 7.04167 17.1917 7.225 17.275L8.65 15.5C8.18333 14.9833 7.85833 14.4 7.675 13.75C7.49167 13.1 7.45 12.45 7.55 11.8L5.525 11.125C5.24167 11.5417 4.88333 11.875 4.45 12.125C4.01667 12.375 3.53333 12.5 3 12.5C2.16667 12.5 1.45833 12.2083 0.875 11.625C0.291667 11.0417 0 10.3333 0 9.5C0 8.66667 0.291667 7.95833 0.875 7.375C1.45833 6.79167 2.16667 6.5 3 6.5C3.83333 6.5 4.54167 6.79167 5.125 7.375C5.70833 7.95833 6 8.66667 6 9.5C6 9.53333 6 9.56667 6 9.6C6 9.63333 6 9.66667 6 9.7L8.025 10.4C8.35833 9.8 8.80417 9.29167 9.3625 8.875C9.92083 8.45833 10.55 8.19167 11.25 8.075V5.9C10.6 5.71667 10.0625 5.3625 9.6375 4.8375C9.2125 4.3125 9 3.7 9 3C9 2.16667 9.29167 1.45833 9.875 0.875C10.4583 0.291667 11.1667 0 12 0C12.8333 0 13.5417 0.291667 14.125 0.875C14.7083 1.45833 15 2.16667 15 3C15 3.7 14.7833 4.3125 14.35 4.8375C13.9167 5.3625 13.3833 5.71667 12.75 5.9V8.075C13.45 8.19167 14.0792 8.45833 14.6375 8.875C15.1958 9.29167 15.6417 9.8 15.975 10.4L18 9.7C18 9.66667 18 9.63333 18 9.6C18 9.56667 18 9.53333 18 9.5C18 8.66667 18.2917 7.95833 18.875 7.375C19.4583 6.79167 20.1667 6.5 21 6.5C21.8333 6.5 22.5417 6.79167 23.125 7.375C23.7083 7.95833 24 8.66667 24 9.5C24 10.3333 23.7083 11.0417 23.125 11.625C22.5417 12.2083 21.8333 12.5 21 12.5C20.4667 12.5 19.9792 12.375 19.5375 12.125C19.0958 11.875 18.7417 11.5417 18.475 11.125L16.45 11.8C16.55 12.45 16.5083 13.0958 16.325 13.7375C16.1417 14.3792 15.8167 14.9667 15.35 15.5L16.775 17.25C16.9583 17.1667 17.15 17.1042 17.35 17.0625C17.55 17.0208 17.7667 17 18 17C18.8333 17 19.5417 17.2917 20.125 17.875C20.7083 18.4583 21 19.1667 21 20C21 20.8333 20.7083 21.5417 20.125 22.125C19.5417 22.7083 18.8333 23 18 23C17.1667 23 16.4583 22.7083 15.875 22.125C15.2917 21.5417 15 20.8333 15 20C15 19.6667 15.0542 19.3458 15.1625 19.0375C15.2708 18.7292 15.4167 18.45 15.6 18.2L14.175 16.425C13.4917 16.8083 12.7625 17 11.9875 17C11.2125 17 10.4833 16.8083 9.8 16.425L8.4 18.2C8.58333 18.45 8.72917 18.7292 8.8375 19.0375C8.94583 19.3458 9 19.6667 9 20C9 20.8333 8.70833 21.5417 8.125 22.125C7.54167 22.7083 6.83333 23 6 23V23M3 10.5C3.28333 10.5 3.52083 10.4042 3.7125 10.2125C3.90417 10.0208 4 9.78333 4 9.5C4 9.21667 3.90417 8.97917 3.7125 8.7875C3.52083 8.59583 3.28333 8.5 3 8.5C2.71667 8.5 2.47917 8.59583 2.2875 8.7875C2.09583 8.97917 2 9.21667 2 9.5C2 9.78333 2.09583 10.0208 2.2875 10.2125C2.47917 10.4042 2.71667 10.5 3 10.5V10.5M6 21C6.28333 21 6.52083 20.9042 6.7125 20.7125C6.90417 20.5208 7 20.2833 7 20C7 19.7167 6.90417 19.4792 6.7125 19.2875C6.52083 19.0958 6.28333 19 6 19C5.71667 19 5.47917 19.0958 5.2875 19.2875C5.09583 19.4792 5 19.7167 5 20C5 20.2833 5.09583 20.5208 5.2875 20.7125C5.47917 20.9042 5.71667 21 6 21V21M12 4C12.2833 4 12.5208 3.90417 12.7125 3.7125C12.9042 3.52083 13 3.28333 13 3C13 2.71667 12.9042 2.47917 12.7125 2.2875C12.5208 2.09583 12.2833 2 12 2C11.7167 2 11.4792 2.09583 11.2875 2.2875C11.0958 2.47917 11 2.71667 11 3C11 3.28333 11.0958 3.52083 11.2875 3.7125C11.4792 3.90417 11.7167 4 12 4V4M12 15C12.7 15 13.2917 14.7583 13.775 14.275C14.2583 13.7917 14.5 13.2 14.5 12.5C14.5 11.8 14.2583 11.2083 13.775 10.725C13.2917 10.2417 12.7 10 12 10C11.3 10 10.7083 10.2417 10.225 10.725C9.74167 11.2083 9.5 11.8 9.5 12.5C9.5 13.2 9.74167 13.7917 10.225 14.275C10.7083 14.7583 11.3 15 12 15V15M18 21C18.2833 21 18.5208 20.9042 18.7125 20.7125C18.9042 20.5208 19 20.2833 19 20C19 19.7167 18.9042 19.4792 18.7125 19.2875C18.5208 19.0958 18.2833 19 18 19C17.7167 19 17.4792 19.0958 17.2875 19.2875C17.0958 19.4792 17 19.7167 17 20C17 20.2833 17.0958 20.5208 17.2875 20.7125C17.4792 20.9042 17.7167 21 18 21V21M21 10.5C21.2833 10.5 21.5208 10.4042 21.7125 10.2125C21.9042 10.0208 22 9.78333 22 9.5C22 9.21667 21.9042 8.97917 21.7125 8.7875C21.5208 8.59583 21.2833 8.5 21 8.5C20.7167 8.5 20.4792 8.59583 20.2875 8.7875C20.0958 8.97917 20 9.21667 20 9.5C20 9.78333 20.0958 10.0208 20.2875 10.2125C20.4792 10.4042 20.7167 10.5 21 10.5V10.5M12 3V3V3V3V3V3V3V3V3V3M3 9.5V9.5V9.5V9.5V9.5V9.5V9.5V9.5V9.5V9.5M12 12.5V12.5V12.5V12.5V12.5V12.5V12.5V12.5V12.5V12.5M21 9.5V9.5V9.5V9.5V9.5V9.5V9.5V9.5V9.5V9.5M6 20V20V20V20V20V20V20V20V20V20M18 20V20V20V20V20V20V20V20V20V20'
											fill='#0040A2'
										/>
									</svg>

									<span className='font-medium'>Global Networking</span>
								</li>
								<li className='flex items-center gap-3 rounded-xl bg-[#F8FAFC] p-4'>
									<svg
										width='21'
										height='21'
										viewBox='0 0 21 21'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'>
										<path
											d='M3.6 7.99556L5.55 8.82056C5.78333 8.3539 6.025 7.9039 6.275 7.47056C6.525 7.03723 6.8 6.6039 7.1 6.17056L5.7 5.89556V5.89556V5.89556L3.6 7.99556V7.99556M7.15 10.0706L10 12.8956C10.7 12.6289 11.45 12.2206 12.25 11.6706C13.05 11.1206 13.8 10.4956 14.5 9.79556C15.6667 8.6289 16.5792 7.33306 17.2375 5.90806C17.8958 4.48306 18.1833 3.17056 18.1 1.97056C16.9 1.88723 15.5833 2.17473 14.15 2.83306C12.7167 3.4914 11.4167 4.4039 10.25 5.57056C9.55 6.27056 8.925 7.02056 8.375 7.82056C7.825 8.62056 7.41667 9.37056 7.15 10.0706V10.0706M11.6 8.44556C11.2167 8.06223 11.025 7.5914 11.025 7.03306C11.025 6.47473 11.2167 6.0039 11.6 5.62056C11.9833 5.23723 12.4583 5.04556 13.025 5.04556C13.5917 5.04556 14.0667 5.23723 14.45 5.62056C14.8333 6.0039 15.025 6.47473 15.025 7.03306C15.025 7.5914 14.8333 8.06223 14.45 8.44556C14.0667 8.8289 13.5917 9.02056 13.025 9.02056C12.4583 9.02056 11.9833 8.8289 11.6 8.44556V8.44556M12.075 16.4706L14.175 14.3706V14.3706V14.3706L13.9 12.9706C13.4667 13.2706 13.0333 13.5414 12.6 13.7831C12.1667 14.0247 11.7167 14.2622 11.25 14.4956L12.075 16.4706V16.4706M19.9 0.145565C20.2167 2.16223 20.0208 4.12473 19.3125 6.03306C18.6042 7.9414 17.3833 9.76223 15.65 11.4956V11.4956V11.4956L16.15 13.9706C16.2167 14.3039 16.2 14.6289 16.1 14.9456C16 15.2622 15.8333 15.5372 15.6 15.7706L11.4 19.9706L9.3 15.0456L5.025 10.7706L0.1 8.67056L4.275 4.47056C4.50833 4.23723 4.7875 4.07056 5.1125 3.97056C5.4375 3.87056 5.76667 3.8539 6.1 3.92056L8.575 4.42056V4.42056V4.42056C10.3083 2.68723 12.125 1.46223 14.025 0.745565C15.925 0.0288979 17.8833 -0.171102 19.9 0.145565V0.145565M1.875 13.9456C2.45833 13.3622 3.17083 13.0664 4.0125 13.0581C4.85417 13.0497 5.56667 13.3372 6.15 13.9206C6.73333 14.5039 7.02083 15.2164 7.0125 16.0581C7.00417 16.8997 6.70833 17.6122 6.125 18.1956C5.70833 18.6122 5.0125 18.9706 4.0375 19.2706C3.0625 19.5706 1.71667 19.8372 0 20.0706C0.233333 18.3539 0.5 17.0081 0.8 16.0331C1.1 15.0581 1.45833 14.3622 1.875 13.9456V13.9456M3.3 15.3456C3.13333 15.5122 2.96667 15.8164 2.8 16.2581C2.63333 16.6997 2.51667 17.1456 2.45 17.5956C2.9 17.5289 3.34583 17.4164 3.7875 17.2581C4.22917 17.0997 4.53333 16.9372 4.7 16.7706C4.9 16.5706 5.00833 16.3289 5.025 16.0456C5.04167 15.7622 4.95 15.5206 4.75 15.3206C4.55 15.1206 4.30833 15.0247 4.025 15.0331C3.74167 15.0414 3.5 15.1456 3.3 15.3456V15.3456'
											fill='#0040A2'
										/>
									</svg>

									<span className='font-medium'>Startup Pitches</span>
								</li>
							</ul>
						</div>

						<aside
							id='speakers'
							className='flex flex-col
							lg:col-span-4 lg:row-start-1 lg:row-end-2 items-start bg-white rounded-2xl
							   sm:p-8'>
							<p className='text-medium mb-2  leading-6.25 font-bold'>
								Featured speaker
							</p>
							{event.featuredSpeaker ? (
								<div
									className='
								flex gap-4 '>
									<div className='relative aspect-square overflow-hidden rounded-full'>
										<Image
											alt={event.featuredSpeaker.name}
											src={event.featuredSpeaker.image}
											fill
											className='object-cover'
										/>
									</div>
									<ul className='gap-6 grid'>
										<li>
											<p className='text-medium font-bold'>
												{event.featuredSpeaker.name}
											</p>
											<p className='mt-1 text-[0.65rem] text-[#64748B]'>
												{event.featuredSpeaker.title}
											</p>
										</li>
									</ul>
								</div>
							) : (
								<p className='text-text-secondary'>
									Speaker details will be announced soon.
								</p>
							)}
							<StyledLink
								href='#speakers'
								className='mt-8 w-full'
								variant='outline'>
								View all speakers
							</StyledLink>
						</aside>

						<div
							className='rounded-2xl flex
							flex-col gap-8 lg:col-start-1 lg:col-end-9 lg:row-start-3 lg:row-end-5 
						 bg-white p-6 shadow-[0px_12px_32px_-4px_#2A343914] sm:p-8'>
							<div className='flex justify-between'>
								<p
									className='mb-6 text-[#191C1E] text-2xl font-bold
								leading-[31.2px] relative 
								before:w-[40px] before:absolute before:-top-2
								before:left-0 before:h-[2px]
								 before:bg-[#0C56D0]'>
									{" "}
									schedule
								</p>

								<button
									className='text-[#0C56D0] flex  items-center
								text-medium font-inter leading-6 font-bold'>
									Download pdf
									<svg
										width='12'
										height='12'
										viewBox='0 0 12 12'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'>
										<path
											d='M6 9L2.25 5.25L3.3 4.1625L5.25 6.1125V0H6.75V6.1125L8.7 4.1625L9.75 5.25L6 9V9M1.5 12C1.0875 12 0.734375 11.8531 0.440625 11.5594C0.146875 11.2656 0 10.9125 0 10.5V8.25H1.5V10.5V10.5V10.5H10.5V10.5V10.5V8.25H12V10.5C12 10.9125 11.8531 11.2656 11.5594 11.5594C11.2656 11.8531 10.9125 12 10.5 12H1.5V12'
											fill='#0C56D0'
										/>
									</svg>
								</button>
							</div>
							{event.schedule?.length ? (
								<ol className='flex flex-col gap-4'>
									{event.schedule.map((item) => (
										<li
											className='flex  gap-6
											 border border-[#F1F5F9] p-6'
											key={`${item.time}-${item.title}`}>
											<p className='flex items-center gap-2 font-semibold text-primary'>
												<time
													className='text-medium
												leading-6 font-bold text-[#0F172A] flex flex-col'>
													{item.time}
													<span
														className='text-xs font-inter leading-4
													tracking[-0.6px] text-[#94A3B8]'>
														90min
													</span>
												</time>
											</p>
											<div>
												<p
													className='font-bold text-large 
												leading-[25.2px] '>
													<span
														className='font-inter  bg-[#DBEAFE] font-bold text-[0.65rem]
													rounded-sm py-1 px-2'>
														Keynote
													</span>
													{item.title}
												</p>
												<p className=' text-medium leading-6 text-[#64748B]'>
													Main Auditorium • Dr. Sarah Jenkins
												</p>
											</div>
										</li>
									))}
								</ol>
							) : (
								<p className='text-text-secondary'>
									The schedule will be announced soon.
								</p>
							)}
						</div>

						<aside
							className=' lg:col-start-9 flex flex-col gap-8
							 lg:col-end-13 lg:row-start-2 lg:row-end-5
'>
							<section className='bg-white rounded-2xl overflow-hidden'>
								<div className='mb-4 aspect-[4/3] bg-background-main'>
									<iframe
										title={`Map showing ${event.location}`}
										src={mapUrl}
										loading='lazy'
										className='h-full w-full border-0'
									/>
								</div>
								<div className='p-6 flex flex-col gap-2'>
									<p
										className='text-large relative 
									before:w-[30px] before:absolute before:-top-2
								before:left-0 before:h-[2px]
								 before:bg-[#0C56D0]
								text-[#0F172A] font-bold font-manrope leading-6.5'>
										Venue
									</p>
									<p
										className='text-large
								text-[#0F172A] font-bold font-manrope leading-6.5'>
										Las Vegas Convention Center
									</p>
									<p
										className='text-small leading-[22.75px]
								  text-[#64748B]
								'>
										3150 Paradise Rd, Las Vegas, NV 89109, United States
									</p>
								</div>
							</section>

							<section
								className='bg-primary rounded-2xl 
								text-white p-6
								font-inter 
							'>
								<p
									className='text-medium 
							leading-6 font-bold flex gap-2 mb-4'>
									<svg
										width='20'
										height='20'
										viewBox='0 0 20 20'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'>
										<path
											d='M9 15H11V9H9V15V15M10 7C10.2833 7 10.5208 6.90417 10.7125 6.7125C10.9042 6.52083 11 6.28333 11 6C11 5.71667 10.9042 5.47917 10.7125 5.2875C10.5208 5.09583 10.2833 5 10 5C9.71667 5 9.47917 5.09583 9.2875 5.2875C9.09583 5.47917 9 5.71667 9 6C9 6.28333 9.09583 6.52083 9.2875 6.7125C9.47917 6.90417 9.71667 7 10 7V7M10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10C20 11.3833 19.7375 12.6833 19.2125 13.9C18.6875 15.1167 17.975 16.175 17.075 17.075C16.175 17.975 15.1167 18.6875 13.9 19.2125C12.6833 19.7375 11.3833 20 10 20V20M10 18C12.2333 18 14.125 17.225 15.675 15.675C17.225 14.125 18 12.2333 18 10C18 7.76667 17.225 5.875 15.675 4.325C14.125 2.775 12.2333 2 10 2C7.76667 2 5.875 2.775 4.325 4.325C2.775 5.875 2 7.76667 2 10C2 12.2333 2.775 14.125 4.325 15.675C5.875 17.225 7.76667 18 10 18V18M10 10V10V10V10V10V10V10V10V10V10'
											fill='white'
										/>
									</svg>

									<span>Essential Info</span>
								</p>
								<ul className='flex flex-col gap-2'>
									<li
										className='flex 
									justify-between items-center'>
										<p>Dress Code</p>
										<p>Business Casual</p>
									</li>
								</ul>
							</section>
						</aside>
					</section>
				</Container>
			</section>
		</>
	);
}
