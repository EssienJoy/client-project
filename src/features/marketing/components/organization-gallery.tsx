import Image from "next/image";
import Container from "@/shared/components/container";

type GallerySectionProps = {
	number: string;
	title: string;
	description?: string;
	galleryImages: {
		src: string;
		title?: string;
		text: string;
	}[];
};

export function GallerySection({
	number,
	title,
	description,
	galleryImages,
}: GallerySectionProps) {
	const headingId = `section-${number}-heading`;

	return (
		<section
			aria-labelledby={headingId}
			className=' pt-8 pb-15 rounded-t-[30px] text-neutral
			 bg-[#0F2A44]'>
			<Container className='grid gap-y-6 gap-x-20 md:grid-cols-2 md:grid-rows-7'>
				<div className='space-y-8 row-span-1'>
					<div className='space-y-5'>
						<p
							id={headingId}
							className='flex font-semibold
					text-2xl leading-10.5
				 items-center gap-4'>
							<div
								aria-hidden='true'
								className='flex size-9
						text-medium shrink-0 
						items-center justify-center rounded-full bg-primary 
						 text-white'>
								{number}
							</div>
							<span>{title}</span>
						</p>

						<p
							className='text-medium 
						font-inter leading-6.5'>
							{description}
						</p>
					</div>
				</div>
				{galleryImages.map(({ src, title, text }, index) => (
					<article key={src} className='space-y-3 row-span-2'>
						<div
							className={`relative
						 overflow-hidden rounded-xl ${index % 2 !== 0 ? "aspect-square" : "aspect-[3/4]"}  w-full  `}>
							<Image fill src={src} alt='' className='object-cover ' />
						</div>
						<div className='space-y-6'>
							<p
								className='font-inter
							text-medium leading-6.5'>
								{title}
							</p>
							<p
								className='text-medium 
							font-inter leading-6.5'>
								{text}
							</p>
						</div>
					</article>
				))}
			</Container>
		</section>
	);
}
