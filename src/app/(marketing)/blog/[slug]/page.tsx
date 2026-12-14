import Image from "next/image";
import { ArrowLeft, Clock } from "lucide-react";
import { notFound } from "next/navigation";

import Hero from "@/features/marketing/components/hero";
import PublishedDateLabel from "@/features/marketing/components/published-date-label";
import { blogArticles } from "@/features/marketing/data/blog-articles";
import Container from "@/shared/components/container";
import StyledLink from "@/shared/components/ui/styled-link";

type BlogArticlePageProps = {
	params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
	return blogArticles.map(({ slug }) => ({ slug }));
}

export default async function BlogArticlePage({
	params,
}: BlogArticlePageProps) {
	const { slug } = await params;
	const article = blogArticles.find((item) => item.slug === slug);

	if (!article) notFound();

	const readingMinutes = Math.max(
		1,
		Math.ceil(article.text.trim().split(/\s+/).filter(Boolean).length / 200),
	);

	return (
		<>
			<Hero>
				<div className='flex max-w-4xl flex-col items-center gap-8 text-center'>
					<p className='rounded-xl border border-border px-8 py-2 text-neutral'>
						Blogs details
					</p>
					<h1 id='hero-heading'>{article.title}</h1>
				</div>
			</Hero>

			<main className='bg-white py-12 md:py-16'>
				<Container className='max-w-4xl'>
					<article className='space-y-8'>
						<StyledLink
							href='/blog'
							variant='outline'
							className='w-fit text-primary'>
							<ArrowLeft aria-hidden='true' size={18} />
							Back to blogs
						</StyledLink>

						<div className='flex flex-wrap items-center gap-6 text-small text-text-secondary'>
							<time
								dateTime={article.dateTime}
								className='flex items-center gap-2'>
								Published
								<PublishedDateLabel
									date={article.date}
									dateTime={article.dateTime}
								/>
							</time>
							<span className='flex items-center gap-2'>
								<Clock aria-hidden='true' size={16} />
								{readingMinutes} min read
							</span>
						</div>

						<div className='relative h-72 overflow-hidden rounded-2xl md:h-[440px]'>
							<Image
								fill
								src={article.image}
								alt={article.imageAlt}
								sizes='(min-width: 1024px) 896px, 100vw'
								className='object-cover'
							/>
						</div>

						<div className='max-w-3xl space-y-5 text-lg leading-8 text-text-secondary'>
							<p>{article.text}</p>
						</div>
					</article>
				</Container>
			</main>
		</>
	);
}
