import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";

import DonationForm from "@/features/marketing/components/donation-form";
import HomeContainer from "@/features/marketing/components/home/home-container";
import PageHero from "@/features/marketing/components/home/page-hero";

export const metadata: Metadata = {
	title: "Giving - Ambassadors Chaplain Corps",
	description:
		"Support the mission of the Ambassadors Chaplain Corps through your generous contributions.",
	keywords: [
		"giving",
		"donations",
		"support",
		"ambassadors",
		"chaplain",
		"corps",
		"contributions",
	],
};

const distributions = [
	{
		number: "24%",
		text: "Campaign Events Hosted",
	},
	{
		number: "30%",
		text: "Digital Outreach",
	},
	{
		number: "25%",
		text: "Operations",
	},
];

export default function GivingPage() {
	return (
		<div className='min-h-screen bg-white'>
			<PageHero
				title={
					<>
						Submit <br />
						Your Donation
					</>
				}
			/>

			<main className='relative z-10'>
				<HomeContainer className='-mt-12 sm:-mt-16 lg:-mt-[230px]'>
					<div className='flex flex-col items-start gap-8 pb-10 sm:gap-10 lg:flex-row lg:gap-10 lg:pb-0 xl:gap-14'>
						<div className='w-full lg:mt-[100px] lg:w-[45%] lg:shrink-0'>
							<DonationForm />
						</div>

						<section
							aria-labelledby='money-heading'
							className='w-full pb-10 pt-2 lg:mt-[220px] lg:w-[55%] lg:pb-16 lg:pt-12'>
							<h2
								id='money-heading'
								className='font-sans text-[32px] font-semibold leading-tight text-text-primary lg:text-[40px]'>
								Where your money
							</h2>
							<p className='mt-3.5 font-sans text-[17px] leading-relaxed text-text-secondary lg:text-[20px]'>
								We believe in full transparency. Here is how we allocate funds
							</p>

							<div className='mt-7 grid max-w-[620px] grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:gap-[18px]'>
								{distributions.map(({ number, text }) => (
									<div
										key={text}
										className='flex flex-col items-center justify-center rounded-xl border border-[#ececec] bg-white px-6 py-6 text-center shadow-[0_4px_18px_rgba(0,0,0,0.03)] lg:px-7 lg:py-7'>
										<CalendarDays
											aria-hidden='true'
											size={24}
											className='text-[#16a34a]'
										/>
										<p className='mt-3.5 font-sans text-[24px] font-semibold leading-none text-black'>
											{number}
										</p>
										<p className='mt-2 font-sans text-medium leading-snug text-[#16a34a]'>
											{text}
										</p>
									</div>
								))}
							</div>
						</section>
					</div>
				</HomeContainer>
			</main>
		</div>
	);
}
