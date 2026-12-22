import Image from "next/image";
import HomeContainer from "./home-container";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

const coreValues = [
	{
		title: "Unity",
		description: "Bringing people together to work towards common goals.",
	},
	{
		title: "Love",
		description: "Serving humanity with compassion and selflessness.",
	},
	{
		title: "Accountability",
		description: "Transparent management of resources and responsibilities.",
	},
	{
		title: "Respect",
		description: "Honoring the dignity and rights of every individual.",
	},
	{
		title: "Integrity",
		description:
			"Upholding ethical principles and accountability in all our endeavors.",
	},
];

type CoreValue = (typeof coreValues)[number];

function ValueCard({ title, description }: CoreValue) {
	return (
		<div className='flex min-h-[290px] flex-col items-center justify-center gap-5 rounded-xl bg-primary p-8 text-center text-white lg:min-h-[340px]'>
			<Image
				src='/images/home/value-icon.png'
				alt=''
				aria-hidden='true'
				width={124}
				height={109}
				className='h-14 w-16 object-contain'
			/>
			<h2 className='font-outfit text-[30px] font-semibold text-white lg:text-[40px]'>
				{title}
			</h2>
			<p className='font-inter text-[18px] font-medium leading-snug text-white/95 lg:text-[21px]'>
				{description}
			</p>
		</div>
	);
}

export default function CoreValuesSection() {
	return (
		<section
			id='core-values'
			aria-labelledby='core-values-heading'
			className='relative z-10 -mt-8 scroll-mt-24 rounded-t-[60px] bg-white py-14 sm:rounded-t-[100px] sm:py-16 lg:-mt-12 lg:rounded-t-[180px] lg:py-24'>
			<HomeContainer>
				<div className='flex flex-col gap-10 lg:flex-row lg:gap-12'>
					<div className='flex w-full flex-col gap-8 lg:w-[42%]'>
						<div className='flex flex-col gap-6'>
							<SectionHeading
								number='05'
								title='Core Values'
								id='core-values-heading'
							/>
							<h2 className='font-outfit text-[26px] font-semibold leading-snug text-black sm:text-[32px] lg:text-[40px]'>
								Every feature was created to solve a real challenge in our daily
								operations:
							</h2>
						</div>

						<div className='flex flex-col gap-6 lg:gap-8'>
							{coreValues.slice(0, 2).map((value) => (
								<Reveal key={value.title}>
									<ValueCard {...value} />
								</Reveal>
							))}
						</div>
					</div>

					<div className='flex w-full flex-col gap-6 lg:w-[58%] lg:gap-8'>
						{coreValues.slice(2).map((value, index) => (
							<Reveal key={value.title} delay={index * 100}>
								<ValueCard {...value} />
							</Reveal>
						))}
					</div>
				</div>
			</HomeContainer>
		</section>
	);
}
