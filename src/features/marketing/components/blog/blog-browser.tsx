"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, Clock, Share2 } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { blogArticles, type BlogArticle } from "../../data/blog-articles";
import HomeContainer from "../home/home-container";
import PageHero from "../home/page-hero";

const INITIAL_VISIBLE = 4;
const LOAD_MORE_STEP = 4;

function getReadingMinutes(text: string) {
	return Math.max(
		1,
		Math.ceil(text.trim().split(/\s+/).filter(Boolean).length / 200),
	);
}

async function copyTextToClipboard(value: string) {
	if (navigator.clipboard?.writeText) {
		try {
			await navigator.clipboard.writeText(value);
			return;
		} catch {
			// Fall back to a temporary textarea when clipboard access is blocked.
		}
	}

	const textarea = document.createElement("textarea");
	textarea.value = value;
	textarea.setAttribute("readonly", "");
	textarea.style.position = "fixed";
	textarea.style.top = "0";
	textarea.style.left = "-9999px";
	textarea.style.opacity = "0";
	document.body.appendChild(textarea);
	textarea.select();

	try {
		document.execCommand("copy");
	} finally {
		document.body.removeChild(textarea);
	}
}

type ArticleCardProps = {
	article: BlogArticle;
	isBookmarked: boolean;
	isLinkCopied: boolean;
	onToggleBookmark: (slug: string) => void;
	onShare: (article: BlogArticle) => void;
};

function ArticleCard({
	article,
	isBookmarked,
	isLinkCopied,
	onToggleBookmark,
	onShare,
}: ArticleCardProps) {
	const href = `/blog/${article.slug}`;
	const titleId = `blog-title-${article.slug}`;
	const readingMinutes = getReadingMinutes(article.text);

	return (
		<article
			aria-labelledby={titleId}
			className='flex flex-col overflow-hidden rounded-xl border border-border/60 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(0,0,0,0.1)] sm:flex-row sm:items-center sm:gap-[30px]'>
			<div className='relative h-[240px] w-full shrink-0 overflow-hidden sm:aspect-square sm:h-auto sm:w-[210px] lg:w-[308px]'>
				<Image
					fill
					src={article.image}
					alt={article.imageAlt}
					sizes='(min-width: 1024px) 309px, (min-width: 640px) 210px, 100vw'
					className='object-cover transition-transform duration-500 hover:scale-[1.03]'
				/>
			</div>

			<div className='flex flex-1 flex-col justify-center gap-7 px-5 pb-6 pt-5 sm:min-h-[308px] sm:gap-[50px] sm:py-6 sm:pl-0 sm:pr-8 lg:gap-[70px]'>
				<div className='flex flex-col gap-3.5'>
					<div className='flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-small font-medium text-text-secondary'>
						<span className='flex items-center gap-1.5'>
							<Clock aria-hidden='true' size={14} />
							{readingMinutes} min read
						</span>
						<time dateTime={article.dateTime} className='flex items-center gap-1.5'>
							<span className='sr-only'>Published </span>
							{article.date}
						</time>
					</div>

					<h2
						id={titleId}
						className='font-sans text-[22px] font-bold leading-snug text-text-primary lg:text-[24px]'>
						<Link
							href={href}
							className='transition-colors hover:text-primary focus-visible:text-primary'>
							{article.title}
						</Link>
					</h2>

					<p className='max-w-md font-sans text-[14px] font-medium leading-relaxed text-text-secondary'>
						{article.text}
					</p>
				</div>

				<div className='flex flex-wrap items-center gap-3'>
					<Link
						href={href}
						className='inline-flex h-10 min-w-[131px] items-center justify-center rounded-xl bg-primary px-4 font-sans text-[14px] font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'>
						Read Article
					</Link>

					<button
						type='button'
						onClick={() => onToggleBookmark(article.slug)}
						aria-pressed={isBookmarked}
						aria-label={
							isBookmarked
								? `Remove bookmark for ${article.title}`
								: `Bookmark ${article.title}`
						}
						title={isBookmarked ? "Remove bookmark" : "Bookmark article"}
						className={cn(
							"inline-flex size-10 items-center justify-center rounded-xl border border-border bg-neutral/60 text-text-secondary transition-colors hover:bg-neutral hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
							isBookmarked && "border-primary/30 bg-primary/10 text-primary",
						)}>
						<Bookmark
							aria-hidden='true'
							size={18}
							className={cn(isBookmarked && "fill-current")}
						/>
					</button>

					<button
						type='button'
						onClick={() => onShare(article)}
						aria-label={`Copy link to ${article.title}`}
						title='Share article'
						className='inline-flex size-10 items-center justify-center rounded-xl border border-border bg-neutral/60 text-text-secondary transition-colors hover:bg-neutral hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'>
						<Share2 aria-hidden='true' size={18} />
					</button>

					{isLinkCopied ? (
						<span
							role='status'
							aria-live='polite'
							className='font-sans text-small font-medium text-primary'>
							Link copied
						</span>
					) : null}
				</div>
			</div>
		</article>
	);
}

export default function BlogBrowser() {
	const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
	const [bookmarkedSlugs, setBookmarkedSlugs] = useState<string[]>([]);
	const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

	const visibleArticles = blogArticles.slice(0, visibleCount);
	const hasMore = visibleCount < blogArticles.length;

	useEffect(() => {
		if (!copiedSlug) return;

		const timeout = window.setTimeout(() => setCopiedSlug(null), 2500);
		return () => window.clearTimeout(timeout);
	}, [copiedSlug]);

	const handleToggleBookmark = (slug: string) => {
		setBookmarkedSlugs((current) =>
			current.includes(slug)
				? current.filter((item) => item !== slug)
				: [...current, slug],
		);
	};

	const handleShare = async (article: BlogArticle) => {
		const url = `${window.location.origin}/blog/${article.slug}`;

		try {
			await copyTextToClipboard(url);
			setCopiedSlug(article.slug);
		} catch {
			setCopiedSlug(null);
		}
	};

	return (
		<div className='min-h-screen bg-white'>
			<PageHero
				tag='Blogs'
				title={
					<>
						Stay Updated with <br />
						Campaign News
					</>
				}
				mobileTitle='Blogs'
			/>

			<main className='pb-12 pt-5 lg:pb-16 lg:pt-7'>
				<HomeContainer>
					<div className='flex items-center gap-5'>
						<button
							type='button'
							aria-pressed='true'
							className='inline-flex h-[46px] w-[140px] items-center justify-center rounded-full bg-primary font-sans text-[14px] font-semibold text-white sm:h-[38px] sm:w-[172px]'>
							All
						</button>
					</div>

					<div className='mt-5 flex flex-col gap-5 lg:mt-6 lg:gap-6'>
						{visibleArticles.map((article) => (
							<ArticleCard
								key={article.slug}
								article={article}
								isBookmarked={bookmarkedSlugs.includes(article.slug)}
								isLinkCopied={copiedSlug === article.slug}
								onToggleBookmark={handleToggleBookmark}
								onShare={handleShare}
							/>
						))}
					</div>

					{hasMore ? (
						<div className='mt-8 flex justify-center lg:mt-10'>
							<button
								type='button'
								onClick={() =>
									setVisibleCount((count) =>
										Math.min(count + LOAD_MORE_STEP, blogArticles.length),
									)
								}
								className='inline-flex h-[48px] items-center justify-center rounded-full bg-primary px-5 font-sans text-[15px] font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'>
								Load more articles
							</button>
						</div>
					) : null}
				</HomeContainer>
			</main>
		</div>
	);
}
