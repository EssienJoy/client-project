import Image from "next/image";
import Container from "@/shared/components/container";

const missionAndVision = [
	{
		number: "02",
		title: "Our Mission",
		id: "mission-heading",
		statement: {
			sm: "Equipping Servants of God as Ambassadors – 2Cor 5:20",
			lg: "To serve, connect, and empower our members while strengthening our community and advancing our shared purpose.",
		},

		images: [
			{
				src: "/images/mission1.jpg",
				alt: "Members gathered together in prayer",
			},
			{
				src: "/images/mission2.jpg",
				alt: "Community members gathered together in prayer",
			},
		],
	},
	{
		number: "03",
		title: "Our Vision",
		id: "vision-heading",
		statement: {
			sm: `Our Vision Is Influencing The World Positively With The Principle's Of The Kingdom Of God, Starting From Our Immediate Environment(S) Through Disciplined Chaplains And Chaplaincy Ministry.`,
			lg: "A connected and empowered community where every member can participate, contribute, and thrive.",
		},
		images: [
			{
				src: "/images/vision1.jpg",
				alt: "Members gathered together in prayer",
			},
			{
				src: "/images/vision2.jpg",
				alt: "Community members gathered together in prayer",
			},
		],
	},
];

export default function MissionVision() {
	return (
		<>
			{missionAndVision.map(({ number, title, id, statement, images }) => (
				<section
					key={id}
					aria-labelledby={id}
					className='py-8
				bg-neutral text-black'>
					<Container
						className='flex 
					flex-col gap-8'>
						<div className='space-y-8'>
							<p
								className='flex font-semibold
					text-[1.3125rem] leading-10.5
				 items-center gap-4'>
								<span
									aria-hidden='true'
									className='flex w-[39px] h-[42px]
									 shrink-0 items-center justify-center 
									 rounded-full bg-primary 
									 text-large text-white'>
									{number}
								</span>
								<span id={id}>{title}</span>
							</p>

							<p
								className='sm:hidden text-2xl
							leading-none font-bold'>
								{statement.sm}
							</p>
							<h3
								className='hidden sm:visible text-2xl
							leading-none font-bold'>
								{statement.lg}
							</h3>
						</div>
						<div
							className='grid
						aspect-square w-full grid-cols-3 grid-rows-6 sm:grid-cols-2 gap-4'>
							{images.map(({ src, alt }, i) => (
								<div
									key={src}
									className={`relative col-span-2  
									overflow-hidden rounded-xl ${
										i === 0
											? "row-start-2 z-10 row-end-7 col-start-1 col-end-3"
											: " col-start-2 row-start-1 row-end-6"
									}`}>
									<Image
										fill
										src={src}
										alt={alt}
										sizes='(min-width: 768px) 25vw, 50vw'
										className='object-cover'
									/>
								</div>
							))}
						</div>
					</Container>
				</section>
			))}
		</>
	);
}
