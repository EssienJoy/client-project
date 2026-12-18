import Image from "next/image";
import Container from "@/shared/components/container";

const mottos = [
	{ src: "/images/gallery1.jpg" },
	{ src: "/images/gallery2.jpg" },
	{ src: "/images/gallery2.jpg" },
	{ src: "/images/gallery2.jpg" },
];

export default function OrganizationImageGrid() {
	return (
		<section aria-label='Organization mottos' className='bg-neutral text-white'>
			<Container>
				<div className='grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4'>
					{mottos.map(({ src }, index) => (
						<article
							key={src}
							className={`relative overflow-hidden rounded-xl ${
								index === 0
									? "row-span-2 sm:min-h-[24rem] md:col-span-2"
									: `aspect-[4/3] sm:min-h-[11rem] ${
											index === 1
												? "md:row-span-2 md:aspect-auto"
												: "md:col-span-1 md:row-span-1"
										}`
							} ${index === 3 ? "hidden sm:block" : ""}`}>
							<Image
								fill
								alt=''
								src={src}
								sizes='(min-width: 1024px) 33vw, 100vw'
								className='object-cover'
							/>
							{index === 0 && (
								<div
									className='absolute bottom-3 left-3 w-[121px]
									md:w-[304px] h-[105px] md:h-[226px]
								rounded-xl border border-solid border-border p-3 md:p-6
								backdrop-blur-[26.5px]'>
									<div className='flex items-center gap-2'>
										<span
											className='size-4 size-[24px] md:size-[12px]
										grid place-items-center rounded-full bg-primary'>
											<span className='size-2 rounded-full bg-white'></span>
										</span>
										<p
											className='text-xs md:tex-2xl
										font-light leading-10.5 text-white'>
											Motto
										</p>
									</div>
									<p
										className='text-medium text-[2.5rem] leading-[100%] 
									font-bold text-white'>
										Unity is Strength
									</p>
								</div>
							)}
						</article>
					))}
				</div>
			</Container>
		</section>
	);
}
