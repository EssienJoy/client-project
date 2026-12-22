import Image from "next/image";
import { cn } from "@/shared/lib/utils";
import HomeContainer from "./home-container";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

type TargetItem = {
	image: string;
	alt: string;
	title: string;
	description?: string;
	tall?: boolean;
};

const columnOne: TargetItem[] = [
	{
		image: "/images/home/target-1.jpg",
		alt: "Chaplains visiting a correctional facility",
		title: "Prisons and Correctional Facilities",
		description:
			"Offering spiritual guidance, emotional support, and vocational training to inmates.",
	},
	{
		image: "/images/home/target-4.jpg",
		alt: "Chaplains supporting children",
		title: "Orphanages and Vulnerable Children",
		description:
			"Supporting orphans and vulnerable children with basic needs, education, and mentorship.",
		tall: true,
	},
	{
		image: "/images/home/target-3.jpg",
		alt: "Chaplains at an educational institution",
		title: "Educational Institutions",
		description:
			"Offering first aid, spiritual care, and emotional support to patients and healthcare workers.",
	},
];

const columnTwo: TargetItem[] = [
	{
		image: "/images/home/target-2.jpg",
		alt: "Chaplains at a hospital",
		title: "Hospitals and Healthcare Facilities",
		description:
			"Offering first aid, spiritual care, and emotional support to patients and healthcare workers.",
		tall: true,
	},
	{
		image: "/images/home/target-5.jpg",
		alt: "Chaplains supporting widows and vulnerable people",
		title: "Widows and Physically Challenged Individuals",
		description:
			"Empowering marginalized groups through skill development and emotional support.",
	},
	{
		image: "/images/home/target-6.jpg",
		alt: "Chaplains providing medical outreach",
		title:
			"Identified communities in need of medical attention by which holistic medical outreach is being done to care for their spirit, soul and body – 3Jn 2",
		tall: true,
	},
];

function TargetCard({ image, alt, title, description, tall }: TargetItem) {
	return (
		<article className='flex flex-col'>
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
			<h2 className='mt-5 font-outfit text-[19px] font-bold leading-snug text-white lg:text-[24px]'>
				{title}
			</h2>
			{description && (
				<p className='mt-2 font-sans text-[16px] font-medium leading-relaxed text-white/90 lg:text-[18px]'>
					{description}
				</p>
			)}
		</article>
	);
}

export default function TargetAreasSection() {
	return (
		<section
			id='target-areas'
			aria-labelledby='target-areas-heading'
			className='relative z-10 -mt-8 scroll-mt-24 rounded-t-[60px] bg-dark-theme py-14 sm:rounded-t-[100px] sm:py-16 lg:-mt-12 lg:rounded-t-[180px] lg:py-24'>
			<HomeContainer>
				<SectionHeading
					number='06'
					title='Target areas and populations served'
					id='target-areas-heading'
					tone='light'
				/>

				<div className='mt-8 grid gap-8 md:grid-cols-2 lg:gap-x-12'>
					<div className='flex flex-col gap-8 lg:gap-12'>
						<p className='font-sans text-[18px] font-medium leading-relaxed text-white lg:text-[21px]'>
							Ambassadors Chaplain Corps operates nationwide and beyond the
							borders of Nigeria, focusing on:
						</p>
						{columnOne.map((item) => (
							<TargetCard key={item.image} {...item} />
						))}
					</div>
					<div className='flex flex-col gap-8 lg:gap-12'>
						{columnTwo.map((item) => (
							<TargetCard key={item.image} {...item} />
						))}
					</div>
				</div>
			</HomeContainer>
		</section>
	);
}
