import Image from "next/image";
import Link from "next/link";
import HomeContainer from "./home-container";
import Reveal from "./reveal";

export default function JoinCta() {
	return (
		<section aria-labelledby='join-heading' className='bg-white py-10 lg:py-16'>
			<HomeContainer>
				<div className='flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12'>
					<Reveal className='flex w-full flex-col items-start gap-6 lg:w-1/2 lg:gap-10'>
						<h2
							id='join-heading'
							className='font-outfit text-[32px] font-bold leading-tight text-text-primary lg:text-[56px]'>
							Join The Movement
						</h2>

						<div className='relative h-[220px] w-full overflow-hidden rounded-xl lg:hidden sm:h-[269px]'>
							<Image
								fill
								src='/images/home/cta.jpg'
								alt='Chaplains serving the community'
								sizes='100vw'
								className='object-cover'
							/>
						</div>

						<p className='max-w-[80%] font-sans text-[18px] font-normal leading-relaxed text-text-primary lg:text-[28px] lg:font-semibold'>
							Become part of a growing network of chaplains, ministers, and
							volunteers committed to transforming lives and communities.
							Whether you are called to serve, support, train, or partner with
							us, there is a place for you in ACC.
						</p>

						<Link
							href='/register'
							className='inline-flex h-[64px] w-full items-center justify-center rounded-xl bg-primary px-8 font-sans text-[18px] font-bold text-white transition-colors hover:bg-primary/85 sm:w-[300px] lg:h-[85px] lg:w-[360px] lg:text-[28px] lg:font-semibold'>
							Join ACC Today
						</Link>
					</Reveal>

					<Reveal delay={120} className='hidden w-full lg:block lg:w-1/2'>
						<div className='relative h-[373px] overflow-hidden rounded-xl'>
							<Image
								fill
								src='/images/home/cta.jpg'
								alt='Chaplains serving the community'
								sizes='(min-width: 1024px) 50vw, 100vw'
								className='object-cover'
							/>
						</div>
					</Reveal>
				</div>
			</HomeContainer>
		</section>
	);
}
