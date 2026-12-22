import Image from "next/image";
import HomeContainer from "./home-container";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

export default function AboutSection() {
	return (
		<section
			id='about'
			aria-labelledby='about-heading'
			className='scroll-mt-24 bg-white py-8 sm:py-10 lg:py-12'>
			<HomeContainer>
				<SectionHeading
					number='01'
					title='About ACC'
					id='about-heading'
				/>

				<div className='mt-8 flex flex-col gap-8 lg:gap-12'>
					<div className='flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-12'>
						<Reveal className='w-full lg:w-1/2'>
							<div className='relative aspect-[16/10] overflow-hidden rounded-xl lg:aspect-auto lg:h-[390px]'>
								<Image
									fill
									src='/images/home/about-1.jpg'
									alt='Chaplains ministering together'
									sizes='(min-width: 1024px) 50vw, 100vw'
									className='object-cover'
								/>
							</div>
						</Reveal>

						<Reveal delay={120} className='flex w-full flex-col gap-5 lg:w-1/2'>
							<p className='text-justify font-sans text-[18px] font-medium leading-relaxed text-text-primary lg:text-[21px]'>
								Founded in 2008, Ambassadors Chaplain Corps (ACC) exists to raise
								disciplined chaplains who positively influence society through
								faith-based leadership, humanitarian service, and community
								transformation. We believe that true ministry extends beyond the
								church walls into hospitals, correctional facilities, schools,
								communities, disaster zones, and every place where people need
								hope, guidance, and support. Through professional chaplaincy
								training and practical community engagement, we prepare
								individuals to become effective ambassadors of peace, unity,
								compassion, and service.
							</p>
							<p className='text-justify font-sans text-[18px] font-medium leading-relaxed text-text-primary lg:text-[21px]'>
								Ambassadors Chaplain Corps Ltd/GTE is a non-profit Para-military
								organization dedicated to equipping Gospel Ministers and
								Christians to serve as help professionals in critical areas of
								human need.
							</p>
						</Reveal>
					</div>

					<div className='flex flex-col-reverse gap-6 lg:flex-row lg:items-start lg:gap-12'>
						<Reveal className='flex w-full flex-col gap-5 lg:w-1/2'>
							<p className='text-justify font-sans text-[18px] font-medium leading-relaxed text-text-primary lg:text-[21px]'>
								The organization came into being with the vision caught by
								Missionary Julianah Ebube, the vision which the Pioneering
								Commandant General, Late Chap. General M. U. Enebeli Ebube [2008
								- 2010] brought into being.
							</p>
							<p className='text-justify font-sans text-[18px] font-medium leading-relaxed text-text-primary lg:text-[21px]'>
								The organization by the name AMBASSADORS CHAPLAIN CORPS LTD/GTE
								was incorporated with the Corporate Affairs Commission, Abuja vide
								Certificate Number 775432 dated 25th September, 2008. Thus The
								Ambassadors Chaplain Corps (ACC) is a registered organization
								according to the provisions of the Constitution of the Federal
								Republic of Nigeria (1999 as amended) and the Companies and
								Allied Matters Act 2006.
							</p>
						</Reveal>

						<Reveal delay={120} className='w-full lg:w-1/2'>
							<div className='relative aspect-[16/10] overflow-hidden rounded-xl lg:aspect-auto lg:h-[390px]'>
								<Image
									fill
									src='/images/home/about-2.jpg'
									alt='Chaplains in prayer and fellowship'
									sizes='(min-width: 1024px) 50vw, 100vw'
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
