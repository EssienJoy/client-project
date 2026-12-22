import Image from "next/image";
import HeroSearch from "./hero-search";
import HomeNavbar from "./home-navbar";

export default function HomeHero() {
	return (
		<section
			aria-labelledby='hero-heading'
			className='relative mx-auto mt-4 w-[95%] max-w-[1500px] overflow-hidden rounded-xl'>
			<Image
				src='/images/home/hero.jpg'
				alt='Ambassadors Chaplain Corps members gathered together'
				fill
				priority
				sizes='95vw'
				className='object-cover'
			/>
			<div className='relative z-10 flex min-h-[560px] flex-col rounded-xl bg-primary/60 sm:min-h-[640px] lg:min-h-[719px]'>
				<HomeNavbar />
				<div className='flex flex-1 flex-col items-center justify-center px-4 pb-14 pt-10 text-center text-white sm:px-8'>
					<h1
						id='hero-heading'
						className='max-w-5xl font-outfit text-[2rem] font-bold leading-[1.12] text-white sm:text-[2.6rem] lg:text-[56px]'>
						Raising Disciplined Chaplains, Serving Humanity, Transforming
						Communities.
					</h1>
					<p className='mt-4 max-w-4xl font-sans text-[18px] font-semibold leading-[1.5] text-white sm:text-[22px] lg:mt-6 lg:text-[28px]'>
						We exist to serve, connect, and empower our members. Our all-in-one
						platform brings our community together, strengthens our mission, and
						ensures no one is left behind.
					</p>
					<HeroSearch />
				</div>
			</div>
		</section>
	);
}
