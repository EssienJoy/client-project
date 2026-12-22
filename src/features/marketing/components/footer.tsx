import Image from "next/image";
import Link from "next/link";
import Container from "@/shared/components/container";

const footerSections = [
	{
		heading: "Platform Navigation",
		links: [
			{ label: "Home", href: "/marketing" },
			{ label: "Members", href: "/members" },
			{ label: "Events", href: "/events" },
			{ label: "Blogs", href: "/blog" },
		],
	},
	{
		heading: "Organization",
		links: [
			{ label: "About Us", href: "/marketing#about" },
			{ label: "Our Mission", href: "/marketing#mission" },
			{ label: "Our Leaders", href: "/marketing#leadership" },
		],
	},
	{
		heading: "Member Support",
		links: [
			{ label: "Become a Member", href: "/register" },
			{ label: "Contact Admin", href: "/marketing" },
			{ label: "Report an Issue", href: "/marketing" },
		],
	},
];

export default function Footer() {
	return (
		<footer className='mt-16 bg-dark-theme pb-8 pt-16 text-white lg:pt-24'>
			<Container className='text-large'>
				<section
					aria-label='Footer sections'
					className='grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]'>
					<div className='flex flex-col gap-6'>
						<Link
							href='/marketing'
							aria-label='Ambassadors Chaplain Corps home'
							className='w-fit'>
							<Image
								src='/images/home/logo.png'
								alt='Ambassadors Chaplain Corps'
								width={56}
								height={56}
								className='size-14 rounded-full object-cover'
							/>
						</Link>
						<h4 className='max-w-md font-sans text-[20px] font-semibold leading-7.5 text-white'>
							A unified platform built to strengthen our structure, serve our
							members, and advance our mission with order and purpose.
						</h4>
						<p className='font-inter text-[18px] text-white/95'>
							info@ambchapcorps.org
						</p>
					</div>

					{footerSections.map(({ heading, links }) => (
						<div className='flex flex-col gap-5' key={heading}>
							<p className='font-sans text-[20px] font-semibold leading-7.5 text-white'>
								{heading}
							</p>
							<ul className='flex flex-col gap-5 text-[18px] font-normal text-white/95'>
								{links.map(({ label, href }) => (
									<li key={label}>
										<Link
											href={href}
											className='transition-colors hover:text-white/70'>
											{label}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</section>

				<p className='mt-16 border-t border-white/10 pt-6 text-center font-inter text-medium text-white/80'>
					Ac Copyright 2025 | Designed &amp; Developed By FadaWebs
				</p>
			</Container>
		</footer>
	);
}
