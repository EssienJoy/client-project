import Image from "next/image";
import Container from "@/shared/components/container";

function OrganizationHistory() {
	return (
		<div
			className='space-y-4 
		text-lg leading-7.5 tracking[-2%] sm:text-xl'>
			<p>
				The organization came into being with the vision caught by Missionary
				Julianah Ebube, the vision which the Pioneering Commandant General, Late
				Chap. General M. U. Enebeli Ebube [2008 – 2010] brought into being.
			</p>
			<p>
				The organization by the name AMBASSADORS CHAPLAIN CORPS LTD/GTE was
				incorporated with the Corporate Affairs Commission, Abuja vide
				Certificate Number 775432 dated 25th September, 2008. Thus The
				Ambassadors Chaplain Corps (ACC) is a registered organization according
				to the provisions of the Constitution of the Federal Republic of Nigeria
				(1999 as amended) and the Companies and Allied Matters Act 2006.
			</p>
		</div>
	);
}

export default function About() {
	return (
		<section
			aria-labelledby='about-heading text-black'
			className='py-8
		bg-neutral'>
			<Container className='space-y-4'>
				<p
					id='about-heading'
					className='flex font-semibold
					text-[1.3125rem] leading-10.5
				 items-center gap-4'>
					<div
						aria-hidden='true'
						className='flex size-9
						text-medium shrink-0 
						items-center justify-center rounded-full bg-primary 
						 text-white'>
						01
					</div>
					<span>About the organisation</span>
				</p>
				<div className='space-y-7'>
					<article className='grid gap-6 md:grid-cols-2'>
						<div className='relative aspect-[4/3] overflow-hidden rounded-2xl'>
							<Image
								fill
								src='/images/about1.jpg'
								alt='Members gathered together in prayer'
								sizes='(min-width: 768px) 50vw, 100vw'
								className='object-cover'
							/>
						</div>
						<OrganizationHistory />
					</article>
					<article className='grid gap-6 md:grid-cols-2'>
						<OrganizationHistory />
						<div className='relative aspect-[4/3] overflow-hidden rounded-2xl'>
							<Image
								fill
								src='/images/about2.jpg'
								alt='Community members gathered together in prayer'
								sizes='(min-width: 768px) 50vw, 100vw'
								className='object-cover'
							/>
						</div>
					</article>
				</div>
			</Container>
		</section>
	);
}
