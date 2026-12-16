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
				<div className='grid  grid-cols-2 gap-2 sm:grid-cols-3'>
					{mottos.map(({ src }, index) => (
						<article
							key={src}
							className={`relative overflow-hidden rounded-xl ${
								index === 0
									? " row-span-2  sm:min-h-[24rem]"
									: "aspect-[4/3] sm:min-h-[11rem]"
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
									className='absolute bottom-3 left-3 w-[121px] h-[105px] 
								rounded-xl border border-solid border-border p-3 
								backdrop-blur-[26.5px]'>
									<div className='flex items-center gap-2'>
										<span
											className='size-4
										grid place-items-center rounded-full bg-primary'>
											<span className='size-2 rounded-full bg-white'></span>
										</span>
										<p
											className='text-xs
										font-light leading-10.5 text-white'>
											Motto
										</p>
									</div>
									<p
										className='text-medium leading-[100%] 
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
