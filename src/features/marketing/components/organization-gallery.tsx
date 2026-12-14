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
			className='my-8 pt-8 pb-15 rounded-t-[60px] text-neutral
			 bg-[#0F2A44]'>
			<Container className='grid gap-y-6 gap-x-20 md:grid-cols-2 md:grid-rows-7'>
				<div className='space-y-8 row-span-1'>
					<div className='space-y-5'>
						<h3
							id='about-heading'
							className='flex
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
						</h3>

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
						 overflow-hidden rounded-xl ${index % 2 !== 0 ? "h-[588px]" : "h-[413px]"}  w-full  `}>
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
