import Image from "next/image";
import Container from "@/shared/components/container";
import StyledLink from "@/shared/components/ui/styled-link";

const blogArticles = [
	{
		image: "/images/blog1.jpg",
		imageAlt: "Community members gathered together",
		date: "December 11, 2026",
		dateTime: "2026-12-11",
		title: "Building stronger communities together",
		text: "Discover how community connection and practical support help individuals and families build a stronger future.",
	},
	{
		image: "/images/blog2.jpg",
		imageAlt: "Community members supporting one another",
		date: "November 20, 2026",
		dateTime: "2026-11-20",
		title: "The power of coming together",
		text: "Small acts of connection can make a lasting difference across a community.",
	},
	{
		image: "/images/blog2.jpg",
		imageAlt: "Community gathering",
		date: "October 8, 2026",
		dateTime: "2026-10-08",
		title: "Creating opportunities through service",
		text: "Learn how service and collaboration open new opportunities for members.",
	},
	{
		image: "/images/blog2.jpg",
		imageAlt: "People taking part in a community activity",
		date: "September 14, 2026",
		dateTime: "2026-09-14",
		title: "Supporting every step forward",
		text: "Practical support helps individuals build confidence and resilience.",
	},
	{
		image: "/images/blog2.jpg",
		imageAlt: "Community members working together",
		date: "August 2, 2026",
		dateTime: "2026-08-02",
		title: "Growing stronger through connection",
		text: "A look at the relationships that help communities thrive.",
	},
];

export default function ClosingSection() {
	return (
		<section className='  bg-neutral py-8'>
			<Container className=''>
				<section className='mb-12'>
					<div className='flex flex-col gap-6 justify-between'>
						<h3
							id='blog-heading'
							className='flex md:text-[1.75rem]
				 items-center gap-4'>
							<div
								aria-hidden='true'
								className='flex size-9
						text-medium md:text-[1.75rem] shrink-0 md:size-[76px] 
						items-center justify-center rounded-full bg-primary 
						 text-white'>
								07
							</div>
							<span>Blog</span>
						</h3>

						<div
							className='flex flex-col md:flex-row gap-6 
						items-start
						 md:items-center justify-between'>
							<p
								className='
							font-bold text-[1.75rem] md:text-[3.5rem]
							md:max-w-xl
							leading-none text-[#0F2A44]'>
								Stay Updated with Campaign News
							</p>
							<StyledLink size='lg' text='lg' href='/blog'>
								View All Blogs
							</StyledLink>
						</div>
					</div>

					<div className='mt-8 grid gap-6 grid-cols-2 md:grid-cols-3 '>
						{blogArticles.map(
							({ image, imageAlt, date, dateTime, title, text }, index) => (
								<article
									key={title}
									className={`overflow-hidden rounded-2xl 
									 space-y-4 bg-white
									p-3 border border-border-color ${index === 0 ? "col-span-1 md:row-span-2" : ""}`}>
									<div
										className={`relative w-full ${
											index === 0 ? "h-[447px]" : "h-[161px]"
										}`}>
										<Image
											fill
											src={image}
											alt={imageAlt}
											className='object-cover overflow-hidden absolute rounded-3xl'
										/>
									</div>
									<div className='flex flex-col gap-4'>
										<h3 className={`font-semibold text-text-primary `}>
											{title}
										</h3>
										{index === 0 && (
											<p
												className='text-medium leading-6.5 
											font-inter text-text-primary'>
												{text}
											</p>
										)}
										<time
											dateTime={dateTime}
											className={`font-inter leading-[100%]
												
												 text-text-secondary flex items-center gap-3 ${
														index === 0
															? "text-small"
															: "text-[0.5rem] sm:text-small"
													}`}>
											<span>
												<svg
													width='16'
													height='16'
													viewBox='0 0 16 16'
													fill='none'
													xmlns='http://www.w3.org/2000/svg'>
													<g clip-path='url(#clip0_555_4900)'>
														<path
															d='M14.5 8C14.5 9.72391 13.8152 11.3772 12.5962 12.5962C11.3772 13.8152 9.72391 14.5 8 14.5C6.27609 14.5 4.62279 13.8152 3.40381 12.5962C2.18482 11.3772 1.5 9.72391 1.5 8C1.5 6.27609 2.18482 4.62279 3.40381 3.40381C4.62279 2.18482 6.27609 1.5 8 1.5C9.72391 1.5 11.3772 2.18482 12.5962 3.40381C13.8152 4.62279 14.5 6.27609 14.5 8ZM0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8ZM7.25 3.75V8C7.25 8.25 7.375 8.48438 7.58437 8.625L10.5844 10.625C10.9281 10.8562 11.3938 10.7625 11.625 10.4156C11.8562 10.0687 11.7625 9.60625 11.4156 9.375L8.75 7.6V3.75C8.75 3.33437 8.41562 3 8 3C7.58437 3 7.25 3.33437 7.25 3.75Z'
															fill='#64748B'
														/>
													</g>
													<defs>
														<clipPath id='clip0_555_4900'>
															<rect width='16' height='16' fill='white' />
														</clipPath>
													</defs>
												</svg>
											</span>
											{date}
										</time>
									</div>
								</article>
							),
						)}
					</div>
				</section>

				<section className='grid place-items-center '>
					<div className='space-y-4 text-center sm:max-w-4xl mx-auto font-semibold text-black'>
						<p
							className='text-4xl sm:text-[3.5rem]
						leading-[100%] leading-10.5 '>
							UNIQUE APPROACH
						</p>
						<p className='text-[1.3125rem] sm:text-2xl sm:leading-[42px]'>
							The Corps integrates a faith-based perspective with professional
							training to ensure holistic support for individuals and
							communities. By combining spiritual care with practical
							assistance, we address the immediate needs of vulnerable
							populations while fostering long-term development and resilience.
						</p>
					</div>
				</section>
			</Container>
		</section>
	);
}
