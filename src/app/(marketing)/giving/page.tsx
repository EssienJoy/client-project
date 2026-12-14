import Image from "next/image";
import {
	ArrowDown,
	BookOpenCheck,
	HandHeart,
	HeartHandshake,
	UsersRound,
} from "lucide-react";

import { Hero } from "@/features/marketing/components";
import Container from "@/shared/components/container";
import StyledLink from "@/shared/components/ui/styled-link";

const impactAreas = [
	{
		icon: HandHeart,
		title: "Community care",
		text: "Help extend practical support and encouragement to people in our community.",
	},
	{
		icon: BookOpenCheck,
		title: "Learning and growth",
		text: "Support opportunities for education, training, and personal development.",
	},
	{
		icon: UsersRound,
		title: "Stronger connections",
		text: "Help bring members together to serve, participate, and grow.",
	},
];

const givingOptions = [
	{
		number: "01",
		title: "Support a program",
		text: "Contribute toward community care, education, or member development.",
	},
	{
		number: "02",
		title: "Give in kind",
		text: "Share useful goods, professional skills, or services with the community.",
	},
	{
		number: "03",
		title: "Give your time",
		text: "Volunteer your time and experience to help bring the mission to life.",
	},
];

export default function GivingPage() {
	return (
		<>
			<Hero>
				<div className='flex max-w-3xl flex-col items-center gap-7 text-center'>
					<p className='flex items-center gap-3 rounded-xl border border-border px-6 py-2 text-neutral'>
						<span
							aria-hidden='true'
							className='size-3 rounded-full bg-neutral'
						/>
						Giving
					</p>
					<h1 id='hero-heading'>Give to strengthen our community</h1>
					<p className='max-w-2xl text-large leading-7 text-white/85'>
						Your generosity helps us serve, connect, and empower our members
						while creating a stronger future for our community.
					</p>
					<StyledLink
						href='#ways-to-give'
						size='lg'
						className='mt-2 rounded-xl bg-[#F2F4F6] text-[#0058BE] hover:bg-[#E8EBEE]'>
						Explore ways to give
						<ArrowDown aria-hidden='true' size={18} />
					</StyledLink>
				</div>
			</Hero>

			<main className='bg-white'>
				<section className='py-12 md:py-20'>
					<Container className='grid items-center gap-10 md:grid-cols-2'>
						<div className='space-y-5'>
							<p className='text-small font-semibold uppercase tracking-wide text-primary'>
								Why giving matters
							</p>
							<h2 className='text-text-primary'>
								Every act of generosity moves our mission forward
							</h2>
							<p className='max-w-xl text-medium leading-7 text-text-secondary'>
								When you give, you help create opportunities for care,
								learning, and connection. Your support helps our community
								respond to needs and build lasting relationships.
							</p>
							<StyledLink
								href='#ways-to-give'
								variant='link'
								className='w-fit px-0 text-[#0058BE]'>
								See how to contribute
								<ArrowDown aria-hidden='true' size={18} />
							</StyledLink>
						</div>
						<div className='relative min-h-72 overflow-hidden rounded-2xl md:min-h-[420px]'>
							<Image
								fill
								src='/images/about2.jpg'
								alt='Community members gathered together'
								sizes='(min-width: 768px) 50vw, 100vw'
								className='object-cover'
							/>
						</div>
					</Container>
				</section>

				<section className='bg-[#F7F9FA] py-12 md:py-16'>
					<Container>
						<div className='mb-8 max-w-2xl space-y-3'>
							<p className='text-small font-semibold uppercase tracking-wide text-primary'>
								Your impact
							</p>
							<h2 className='text-text-primary'>
								Help make meaningful work possible
							</h2>
						</div>
						<div className='grid gap-5 md:grid-cols-3'>
							{impactAreas.map(({ icon: Icon, title, text }) => (
								<article
									key={title}
									className='rounded-2xl border border-border bg-white p-6'>
									<div className='mb-5 flex size-12 items-center justify-center rounded-full bg-[#EAF2F8] text-[#0058BE]'>
										<Icon aria-hidden='true' size={22} />
									</div>
									<h3 className='text-h4 text-text-primary'>{title}</h3>
									<p className='mt-3 text-medium leading-6 text-text-secondary'>
										{text}
									</p>
								</article>
							))}
						</div>
					</Container>
				</section>

				<section
					id='ways-to-give'
					aria-labelledby='ways-to-give-heading'
					className='py-12 md:py-20'>
					<Container>
						<div className='mb-8 max-w-2xl space-y-3'>
							<p className='text-small font-semibold uppercase tracking-wide text-primary'>
								Be part of the change
							</p>
							<h2 id='ways-to-give-heading' className='text-text-primary'>
								Ways to give
							</h2>
							<p className='text-medium leading-6 text-text-secondary'>
								Choose the kind of support that works for you.
							</p>
						</div>
						<div className='grid gap-5 md:grid-cols-3'>
							{givingOptions.map(({ number, title, text }) => (
								<article
									key={number}
									className='rounded-2xl border border-border p-6'>
									<p className='mb-6 flex size-11 items-center justify-center rounded-full bg-primary text-small font-semibold text-white'>
										{number}
									</p>
									<h3 className='text-h4 text-text-primary'>{title}</h3>
									<p className='mt-3 text-medium leading-6 text-text-secondary'>
										{text}
									</p>
								</article>
							))}
						</div>
					</Container>
				</section>

				<section className='pb-12 md:pb-20'>
					<Container>
						<div className='flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-8 text-white md:flex-row md:items-center md:p-12'>
							<div className='max-w-2xl space-y-3'>
								<h2>Thank you for standing with our community</h2>
								<p className='text-medium leading-6 text-white/85'>
									Every contribution of time, resources, or support helps us
									continue our shared work.
								</p>
							</div>
							<StyledLink
								href='/marketing'
								variant='outline'
								size='lg'
								className='shrink-0 rounded-xl border-white text-white hover:bg-white/10'>
								Our mission
								<HeartHandshake aria-hidden='true' size={18} />
							</StyledLink>
						</div>
					</Container>
				</section>
			</main>
		</>
	);
}
