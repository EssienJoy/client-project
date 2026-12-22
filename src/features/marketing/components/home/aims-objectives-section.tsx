import Image from "next/image";
import { cn } from "@/shared/lib/utils";
import HomeContainer from "./home-container";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

type AimItem = {
	image: string;
	alt: string;
	text: string;
	tall?: boolean;
};

const columnOne: AimItem[] = [
	{
		image: "/images/home/aims-1.jpg",
		alt: "Chaplains reaching out to the community",
		text: "To reduce crime, corruption and cultism — the three C’s (which have eaten deep into the fabric of Nigeria as a nation) to the barest minimum level.",
	},
	{
		image: "/images/home/aims-2.jpg",
		alt: "Chaplains providing relief materials",
		text: "To effectively manage aids and relief materials during disasters, emergency, and other times.",
		tall: true,
	},
	{
		image: "/images/home/aims-3.jpg",
		alt: "Chaplains offering first aid assistance",
		text: "To co-operatively assist accident victims through the medical unit of the Corps by rendering First Aid Service both spiritually and physically in times of emergency situations like accidents, disasters, environmental mishaps etc.",
	},
];

const columnTwo: AimItem[] = [
	{
		image: "/images/home/aims-4.jpg",
		alt: "Chaplains supporting skill acquisition",
		text: "To establish skill acquisition centers for human and capital development as this will make them self-independent and self-employed",
		tall: true,
	},
	{
		image: "/images/home/aims-5.jpg",
		alt: "Chaplains teaching in a classroom",
		text: "To educate religious clerics like pastors, Christian leaders, workers, and matured Christians, who will serve as Chaplain officers in such areas as civil society, military and paramilitary establishments, on acceptable best practices at all times and during crises situations such as civil disturbances, national emergencies and disasters.",
	},
	{
		image: "/images/home/aims-6.jpg",
		alt: "Chaplains marching in formation",
		text: "To maintain the highest standards of Chaplaincy corps member's conduct, etiquette and discipline",
	},
];

function AimCard({ image, alt, text, tall }: AimItem) {
	return (
		<article className='flex flex-col gap-5'>
			<Reveal>
				<div
					className={cn(
						"relative overflow-hidden rounded-xl",
						tall
							? "h-[340px] sm:h-[460px] lg:h-[588px]"
							: "h-[280px] sm:h-[360px] lg:h-[413px]",
					)}>
					<Image
						fill
						src={image}
						alt={alt}
						sizes='(min-width: 768px) 45vw, 95vw'
						className='object-cover'
					/>
				</div>
			</Reveal>
			<p className='text-justify font-sans text-[18px] font-medium leading-relaxed text-white lg:text-[21px]'>
				{text}
			</p>
		</article>
	);
}

export default function AimsObjectivesSection() {
	return (
		<section
			id='aims'
			aria-labelledby='aims-heading'
			className='relative scroll-mt-24 rounded-t-[60px] bg-dark-theme py-14 sm:rounded-t-[100px] sm:py-16 lg:rounded-t-[180px] lg:py-24'>
			<HomeContainer>
				<SectionHeading
					number='04'
					title='Aims and Objectives'
					id='aims-heading'
					tone='light'
				/>

				<div className='mt-8 grid gap-8 md:grid-cols-2 lg:gap-x-12'>
					<div className='flex flex-col gap-8 lg:gap-12'>
						{columnOne.map((item) => (
							<AimCard key={item.image} {...item} />
						))}
					</div>
					<div className='flex flex-col gap-8 lg:gap-12'>
						{columnTwo.map((item) => (
							<AimCard key={item.image} {...item} />
						))}
					</div>
				</div>
			</HomeContainer>
		</section>
	);
}
