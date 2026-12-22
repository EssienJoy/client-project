import Image from "next/image";
import HomeContainer from "./home-container";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

const missionImages = [
	{
		src: "/images/home/mission-1.jpg",
		alt: "Chaplains serving at a community event",
	},
	{
		src: "/images/home/mission-2.jpg",
		alt: "Chaplains gathered together in fellowship",
	},
];

const visionImages = [
	{
		src: "/images/home/vision-1.jpg",
		alt: "Chaplain ministering to a congregation",
	},
	{
		src: "/images/home/vision-2.jpg",
		alt: "Chaplain addressing a gathering",
	},
];

export function MissionSection() {
	return (
		<section
			id='mission'
			aria-labelledby='mission-heading'
			className='scroll-mt-24 bg-white py-8 sm:py-10 lg:py-12'>
			<HomeContainer>
				<SectionHeading
					number='02'
					title='Our Mission'
					id='mission-heading'
				/>
				<h2 className='mt-5 max-w-[90%] font-outfit text-[28px] font-bold leading-[1.15] text-text-primary sm:text-[40px] lg:max-w-[70%] lg:text-[60px]'>
					Equipping Servants of God as Ambassadors - 2Cor 5:20
				</h2>

				<div className='mt-8 grid gap-5 sm:grid-cols-2 lg:gap-10'>
					{missionImages.map(({ src, alt }, index) => (
						<Reveal key={src} delay={index * 120}>
							<div className='relative h-[280px] overflow-hidden rounded-xl sm:h-[400px] lg:h-[605px]'>
								<Image
									fill
									src={src}
									alt={alt}
									sizes='(min-width: 640px) 50vw, 100vw'
									className='object-cover'
								/>
							</div>
						</Reveal>
					))}
				</div>
			</HomeContainer>
		</section>
	);
}

export function VisionSection() {
	return (
		<section
			id='vision'
			aria-labelledby='vision-heading'
			className='scroll-mt-24 bg-white py-8 sm:py-10 lg:py-12'>
			<HomeContainer>
				<SectionHeading
					number='03'
					title='Vision'
					id='vision-heading'
				/>
				<p className='mt-5 text-center font-sans text-[28px] font-bold leading-[1.15] text-text-primary sm:text-[40px] lg:text-[56px]'>
					Our Vision Is Influencing The World Positively With The Principle&apos;s
					Of The Kingdom Of God, Starting From Our Immediate Environment(S)
					Through Disciplined Chaplains And Chaplaincy Ministry.
				</p>

				<div className='mt-8 grid gap-5 sm:grid-cols-2 lg:gap-10'>
					{visionImages.map(({ src, alt }, index) => (
						<Reveal key={src} delay={index * 120}>
							<div className='relative h-[280px] overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(0,0,0,0.24)] sm:h-[400px] lg:h-[605px]'>
								<Image
									fill
									src={src}
									alt={alt}
									sizes='(min-width: 640px) 50vw, 100vw'
									className='object-cover'
								/>
							</div>
						</Reveal>
					))}
				</div>
			</HomeContainer>
		</section>
	);
}
