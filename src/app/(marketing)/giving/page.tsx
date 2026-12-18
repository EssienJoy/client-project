import Image from "next/image";
import {
	ArrowDown,
	BookOpenCheck,
	HandHeart,
	HeartHandshake,
	UsersRound,
} from "lucide-react";

import { Hero } from "@/features/marketing/components";
import DonationForm from "@/features/marketing/components/donation-form";
import Container from "@/shared/components/container";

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
		<>
			<Hero>
				<Container
					className='flex flex-col items-center 
				justify-center py-20'>
					<h1
						id='hero-heading'
						className='max-w-180 mx-auto 
					text-neutral text-center'>
						Submit Your Contribution
					</h1>
				</Container>
			</Hero>

			<main className=''>
				<section className='pt-4 sm:pt-8 mb-30'>
					<Container className='flex flex-col gap-4.5 relative'>
						<DonationForm />
						<div
							className='rounded-xl
						col-start-2 gap-10 flex flex-col '>
							<div>
								<h2 className='text-black'>Where your money </h2>
								<h4 className='mt-2 text-text-secondary'>
									We believe in full transparency. Here is how we allocate funds
								</h4>
							</div>
							<div className='p-2 grid grid-cols-2 gap-4.5'>
								{distributions.map((distribution, i) => (
									<div
										key={i + 1}
										className='flex flex-col justify-center 
									bg-neutral border-border border p-2 items-center
								border-solid rounded-xl'>
										<svg
											width='24'
											height='24'
											viewBox='0 0 24 24'
											fill='none'
											xmlns='http://www.w3.org/2000/svg'>
											<path
												d='M15.8438 20.2035C15.4688 20.2035 15.1875 19.899 15.1875 19.524V16.1955C15.1875 15.8205 15.4688 15.5392 15.8438 15.5392H19.1722C19.5472 15.5392 19.8517 15.8205 19.8517 16.1955V19.524C19.8517 19.899 19.5472 20.2035 19.1722 20.2035H15.8438ZM19.1722 16.1955H15.8438V19.524H19.1722V16.1955ZM22.5 2.25C23.3205 2.25 24 2.9295 24 3.75V22.5C24 23.3205 23.3205 24 22.5 24H1.5C0.6795 24 0 23.3205 0 22.5V3.75C0 2.9295 0.6795 2.25 1.5 2.25H7.5V0.75C7.5 0.32775 7.8285 0 8.25 0C8.6715 0 9 0.3285 9 0.75V2.25H15V0.75C15 0.32775 15.3285 0 15.75 0C16.1715 0 16.5 0.3285 16.5 0.75V2.25H22.5ZM1.5 22.5H22.5V3.75H16.5V4.5C16.5 4.92225 16.1715 5.25 15.75 5.25C15.3285 5.25 15 4.9215 15 4.5V3.75H9V4.5C9 4.92225 8.6715 5.25 8.25 5.25C7.8285 5.25 7.5 4.9215 7.5 4.5V3.75H1.5V22.5Z'
												fill='#185656'
											/>
										</svg>
										<p
											className='text-medium sm:text-2xl leading-10.5 font-semibold
									text-text-primary'>
											{distribution.number}
										</p>
										<p className='text-xs sm:text-medium font-inter leading-none'>
											{distribution.text}
										</p>
									</div>
								))}
							</div>
						</div>
					</Container>
				</section>
			</main>
		</>
	);
}
