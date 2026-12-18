import Container from "@/shared/components/container";
import Logo from "@/shared/components/logo";

const footerSections = [
	{
		heading: "Platform Navigation",
		items: ["Home", "Members", "Departments", "Events", "Reports"],
	},
	{
		heading: "Organization",
		items: ["About Us", "Our Mission", "Leadership Structure"],
	},
	{
		heading: "Member Support",
		items: ["Help Center", "User Guide", "Contact Admind", "Report an Issue"],
	},
];

export default function Footer() {
	return (
		<footer className='bg-dark-theme pb-6 pt-24  text-white'>
			<Container className='text-large'>
				<section
					aria-label='Footer sections'
					className='flex flex-col sm:flex-row flex-wrap
				 gap-8'>
					<div
						className='flex min-w-50 flex-1 flex-col
					gap-6'>
						<h1>
							<Logo className='font-sans leading-[100%]' />
						</h1>
						<h4 className='leading-7.5'>
							A unified platform built to strengthen our structure, serve our
							members, and advance our mission with order and purpose.
						</h4>
						<p className='font-inter text-medium'>admin@platform.org</p>
					</div>
					{footerSections.map(({ heading, items }) => (
						<div className='flex gap-4   flex-col' key={heading}>
							<p
								className='leading-7.5
							text-[1.3125rem] font-semibold'>
								{heading}
							</p>
							<ul
								className=' flex flex-col gap-4 font-inter
							leading-7 text-medium'>
								{items.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					))}
				</section>
				<p
					className='mt-20
				text-medium leading-10.25 font-inter'>
					© Copyright 2025 | Design & Developed By Onixtheme - License | Powered
					By Webflow
				</p>
			</Container>
		</footer>
	);
}
