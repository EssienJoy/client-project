import Image from "next/image";
import HomeContainer from "./home-container";
import Reveal from "./reveal";

export default function IntroGallery() {
	return (
		<section
			aria-label='Ambassadors Chaplain Corps motto and offices'
			className='bg-white py-8 sm:py-10 lg:py-12'>
			<HomeContainer>
				<div className='flex flex-col gap-4 sm:flex-row sm:items-stretch sm:gap-5 lg:gap-7'>
					<Reveal className='w-full sm:w-[40%]'>
						<div className='relative h-[300px] overflow-hidden rounded-xl sm:h-[520px] lg:h-[810px]'>
							<Image
								fill
								src='/images/home/motto.jpg'
								alt='Chaplain speaking at a podium'
								sizes='(min-width: 1024px) 38vw, (min-width: 640px) 40vw, 100vw'
								className='object-cover'
							/>
							<div className='absolute bottom-5 left-5 right-5 flex flex-col gap-2.5 rounded-xl border border-white/90 bg-gradient-to-r from-[#7c818a] to-[#c5c5c5] p-5 sm:bottom-8 sm:left-8 sm:right-auto sm:w-[min(82%,280px)] lg:bottom-12 lg:left-12 lg:gap-5 lg:p-8'>
								<div className='flex items-center gap-2.5'>
									<span className='flex size-5 items-center justify-center rounded-full bg-primary lg:size-6'>
										<span className='size-2.5 rounded-full bg-white lg:size-3' />
									</span>
									<p className='font-sans text-[14px] font-light text-white lg:text-[24px]'>
										Motto
									</p>
								</div>
								<h2 className='font-outfit text-[24px] font-bold leading-[1.1] text-white sm:text-[28px] lg:text-[40px]'>
									Unity <br />
									is Strength
								</h2>
							</div>
						</div>
					</Reveal>

					<Reveal delay={120} className='hidden w-[30%] sm:block'>
						<div className='relative h-[520px] overflow-hidden rounded-xl lg:h-[810px]'>
							<Image
								fill
								src='/images/home/office-three.jpg'
								alt='Chaplains in uniform gathered for an event'
								sizes='(min-width: 1024px) 30vw, 30vw'
								className='object-cover'
							/>
						</div>
					</Reveal>

					<div className='flex w-full gap-4 sm:w-[30%] sm:flex-col sm:gap-5 lg:gap-7'>
						<Reveal delay={200} className='w-1/2 sm:w-full'>
							<div className='relative h-[170px] overflow-hidden rounded-xl sm:h-[250px] lg:h-[391px]'>
								<Image
									fill
									src='/images/home/office-two.jpg'
									alt='Chaplains gathered together'
									sizes='(min-width: 1024px) 30vw, (min-width: 640px) 30vw, 50vw'
									className='object-cover'
								/>
							</div>
						</Reveal>
						<Reveal delay={280} className='w-1/2 sm:w-full'>
							<div className='relative h-[170px] overflow-hidden rounded-xl sm:h-[250px] lg:h-[391px]'>
								<Image
									fill
									src='/images/home/office-one.jpg'
									alt='Chaplains at an official gathering'
									sizes='(min-width: 1024px) 30vw, (min-width: 640px) 30vw, 50vw'
									className='object-cover'
								/>
							</div>
						</Reveal>
					</div>
				</div>
			</HomeContainer>
		</section>
	);
}
