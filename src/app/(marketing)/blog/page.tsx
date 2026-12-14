import { BlogCard, Hero } from "@/features/marketing/components";
import { blogArticles } from "@/features/marketing/data/blog-articles";
import Container from "@/shared/components/container";
import { Button } from "@/shared/components/ui/button";

const page = () => {
	return (
		<>
			{" "}
			<Hero>
				<div
					className='max-w-3xl 
                    flex flex-col items-center gap-8'>
					<h3
						className='text-neutral border-border
                            flex items-center gap-5 border border-solid rounded-xl
                        px-8 py-2'>
						<span className='bg-neutral w-5 h-5 rounded-full'></span>
						Blogs
					</h3>
					<h1 id='hero-heading' className='text-center'>
						Stay Updated with Campaign News
					</h1>
				</div>
			</Hero>
			<main className='bg-white py-16'>
				<Container>
					<div className='grid gap-6'>
						{blogArticles.map(({ slug, ...article }) => (
							<BlogCard
								key={slug}
								{...article}
								href={`/blog/${slug}`}
							/>
						))}
					</div>
					<div className='mt-8 flex justify-center'>
						<Button
							type='button'
							variant='outline'
							size='lg'
							className='border-0 flex items-center gap-2
                            text-medium leading-6
                             bg-[#F2F4F6] text-[#0058BE]
                              hover:bg-[#E8EBEE]'>
							View more articles
							<svg
								width='12'
								height='8'
								viewBox='0 0 12 8'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'>
								<path
									d='M6 7.4L0 1.4L1.4 0L6 4.6L10.6 0L12 1.4L6 7.4V7.4'
									fill='#0058BE'
								/>
							</svg>
						</Button>
					</div>
				</Container>
			</main>
		</>
	);
};

export default page;
