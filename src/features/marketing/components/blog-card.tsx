import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import PublishedDateLabel from "./published-date-label";
import BlogCardActions from "./blog-card-actions";
import { StyledLink } from "@/shared/components";

type BlogCardProps = {
	image: string;
	imageAlt: string;
	date: string;
	dateTime: string;
	title: string;
	text: string;
	href?: string;
};

const BlogCard = ({
	image,
	imageAlt,
	date,
	dateTime,
	title,
	text,
	href = "#",
}: BlogCardProps) => {
	const readingMinutes = Math.max(
		1,
		Math.ceil(text.trim().split(/\s+/).filter(Boolean).length / 200),
	);

	return (
		<article
			className=' 
        cursor-pointer overflow-hidden rounded-xl 
        border border-border bg-white flex shadow-[0px_4px_24px_0px_#191C1E0A]
        '>
			<Link
				href={href}
				aria-label={`Read ${title}`}
				className='relative block h-60 overflow-hidden aspect-square'>
				<Image
					fill
					src={image}
					alt={imageAlt}
					sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
					className='object-cover'
				/>
			</Link>

			<div className='flex flex-col gap-2 p-6 '>
				<div className='flex flex-wrap items-center gap-x-4 gap-y-2 text-small text-text-secondary'>
					<span className='flex items-center gap-2'>
						<svg
							width='12'
							height='12'
							viewBox='0 0 12 12'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'>
							<path
								d='M7.75833 8.575L8.575 7.75833L6.41667 5.6V2.91667H5.25V6.06667L7.75833 8.575V8.575M5.83333 11.6667C5.02639 11.6667 4.26806 11.5135 3.55833 11.2073C2.84861 10.901 2.23125 10.4854 1.70625 9.96042C1.18125 9.43542 0.765625 8.81806 0.459375 8.10833C0.153125 7.39861 0 6.64028 0 5.83333C0 5.02639 0.153125 4.26806 0.459375 3.55833C0.765625 2.84861 1.18125 2.23125 1.70625 1.70625C2.23125 1.18125 2.84861 0.765625 3.55833 0.459375C4.26806 0.153125 5.02639 0 5.83333 0C6.64028 0 7.39861 0.153125 8.10833 0.459375C8.81806 0.765625 9.43542 1.18125 9.96042 1.70625C10.4854 2.23125 10.901 2.84861 11.2073 3.55833C11.5135 4.26806 11.6667 5.02639 11.6667 5.83333C11.6667 6.64028 11.5135 7.39861 11.2073 8.10833C10.901 8.81806 10.4854 9.43542 9.96042 9.96042C9.43542 10.4854 8.81806 10.901 8.10833 11.2073C7.39861 11.5135 6.64028 11.6667 5.83333 11.6667V11.6667M5.83333 5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333M5.83333 10.5C7.12639 10.5 8.22743 10.0455 9.13646 9.13646C10.0455 8.22743 10.5 7.12639 10.5 5.83333C10.5 4.54028 10.0455 3.43924 9.13646 2.53021C8.22743 1.62118 7.12639 1.16667 5.83333 1.16667C4.54028 1.16667 3.43924 1.62118 2.53021 2.53021C1.62118 3.43924 1.16667 4.54028 1.16667 5.83333C1.16667 7.12639 1.62118 8.22743 2.53021 9.13646C3.43924 10.0455 4.54028 10.5 5.83333 10.5V10.5'
								fill='#515F74'
							/>
						</svg>
						{readingMinutes} min read
					</span>
					<time dateTime={dateTime} className='flex items-center gap-2'>
						<span>Published</span>
						<PublishedDateLabel date={date} dateTime={dateTime} />
					</time>
				</div>

				<h2 className='text-[#191C1E] leading-7.5 font-bold text-2xl'>
					<Link href={href} className='hover:text-[#0058BE]'>
						{title}
					</Link>
				</h2>
				<p
					className='text-[#515F74] text-small font-inter leading-5.5
                max-w-md '>
					{text}
				</p>

				<div className='mt-8 flex items-center gap-3'>
					<StyledLink
						href={href}
						className='w-fit rounded-lg bg-[#0058BE] px-4 py-2 text-white hover:bg-[#004A9E]'>
						Read article
						<ArrowUpRight aria-hidden='true' size={18} />
					</StyledLink>
					<BlogCardActions />
				</div>
			</div>
		</article>
	);
};

export default BlogCard;
