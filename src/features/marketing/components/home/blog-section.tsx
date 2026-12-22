import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { blogArticles } from "@/features/marketing/data/blog-articles";
import HomeContainer from "./home-container";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";

const featuredArticle = blogArticles[0];
const featuredImage = "/images/home/blog-1.jpg";
const gridImages = [
	"/images/home/blog-2.jpg",
	"/images/home/blog-3.jpg",
	"/images/home/blog-1.jpg",
	"/images/home/blog-2.jpg",
];
const gridArticles = blogArticles.slice(1, 5).map((article, index) => ({
	...article,
	image: gridImages[index],
}));

export default function BlogSection() {
	return (
		<section
			id='blog'
			aria-labelledby='blog-heading'
			className='scroll-mt-24 bg-white py-8 sm:py-10 lg:py-12'>
			<HomeContainer>
				<div className='flex flex-col gap-5'>
					<SectionHeading number='07' title='Blog' id='blog-heading' />

					<div className='flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between'>
						<h2 className='font-outfit text-[28px] font-bold leading-tight text-text-primary md:max-w-[60%] lg:text-[52px] xl:text-[60px]'>
							Stay Updated with Campaign News
						</h2>
						<Link
							href='/blog'
							className='inline-flex h-[60px] w-full items-center justify-center rounded-xl bg-primary px-6 font-sans text-[18px] font-semibold text-white transition-colors hover:bg-primary/85 md:w-[280px] md:text-[22px] lg:h-[85px] lg:w-[337px] lg:text-[28px]'>
							View All Blogs
						</Link>
					</div>

					<div className='mt-3 flex flex-col gap-5 lg:flex-row'>
						<Reveal className='w-full lg:w-[40%]'>
							<Link
								href={`/blog/${featuredArticle.slug}`}
								className='group flex h-full flex-col gap-4 rounded-3xl border border-text-secondary/50 p-3'>
								<div className='relative h-[240px] overflow-hidden rounded-3xl sm:h-[380px] lg:h-[447px]'>
									<Image
										fill
										src={featuredImage}
										alt={featuredArticle.imageAlt}
										sizes='(min-width: 1024px) 40vw, 100vw'
										className='object-cover transition-transform duration-500 group-hover:scale-[1.03]'
									/>
								</div>
								<div className='flex flex-col gap-3 px-2 pb-2'>
									<h4 className='font-sans text-[24px] font-semibold leading-snug text-black lg:text-[28px]'>
										{featuredArticle.title}
									</h4>
									<p className='font-sans text-[16px] leading-relaxed text-black/80'>
										Every member, volunteer, and contribution counts. And with
										this platform, we ensure every effort is recognized, every
										voice is heard, and every life is touched.
									</p>
									<time
										dateTime={featuredArticle.dateTime}
										className='flex items-center gap-2.5 font-sans text-[16px] text-text-secondary'>
										<Clock aria-hidden='true' size={16} />
										{featuredArticle.date}
									</time>
								</div>
							</Link>
						</Reveal>

						<div className='grid w-full gap-5 sm:grid-cols-2 lg:w-[60%]'>
							{gridArticles.map((article, index) => (
								<Reveal key={article.slug} delay={index * 90}>
									<Link
										href={`/blog/${article.slug}`}
										className='group flex h-full flex-col gap-4 rounded-3xl border border-text-secondary/50 p-3'>
										<div className='relative h-[150px] overflow-hidden rounded-3xl sm:h-[161px]'>
											<Image
												fill
												src={article.image}
												alt={article.imageAlt}
												sizes='(min-width: 1024px) 28vw, (min-width: 640px) 48vw, 100vw'
												className='object-cover transition-transform duration-500 group-hover:scale-[1.03]'
											/>
										</div>
										<div className='flex flex-1 flex-col justify-between gap-4 px-2 pb-2'>
											<h4 className='font-sans text-[19px] font-semibold leading-snug text-text-primary lg:text-[24px]'>
												{article.title}
											</h4>
											<time
												dateTime={article.dateTime}
												className='flex items-center gap-2.5 font-sans text-small text-text-secondary'>
												<Clock aria-hidden='true' size={16} />
												{article.date}
											</time>
										</div>
									</Link>
								</Reveal>
							))}
						</div>
					</div>
				</div>
			</HomeContainer>
		</section>
	);
}
