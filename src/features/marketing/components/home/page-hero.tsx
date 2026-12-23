import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";
import HomeNavbar from "./home-navbar";

type PageHeroProps = {
	tag?: string;
	title: ReactNode;
	mobileTitle?: ReactNode;
	titleClassName?: string;
	children?: ReactNode;
	className?: string;
	contentClassName?: string;
};

export default function PageHero({
	tag,
	title,
	mobileTitle,
	titleClassName,
	children,
	className,
	contentClassName,
}: PageHeroProps) {
	return (
		<div className='px-3 pt-4 sm:px-5 lg:px-7'>
			<section
				className={cn(
					"flex min-h-[340px] w-full flex-col rounded-xl bg-primary sm:min-h-[420px] md:min-h-[560px] lg:min-h-[676px]",
					className,
				)}>
				<HomeNavbar />

				<div
					className={cn(
						"flex flex-1 flex-col items-center justify-center gap-8 px-4 pb-12 pt-4 text-center sm:px-6 md:gap-10 md:pb-16 lg:gap-12 lg:pb-20",
						contentClassName,
					)}>
					{tag ? (
						<div className='hidden h-[52px] min-w-[192px] items-center justify-center gap-5 rounded-xl border border-border px-6 md:flex'>
							<span
								aria-hidden='true'
								className='size-[19px] rounded-sm bg-neutral'
							/>
							<span className='font-sans text-[24px] font-semibold leading-none text-white lg:text-[28px]'>
								{tag}
							</span>
						</div>
					) : null}

					<h1
						className={cn(
							"font-sans text-[42px] font-bold leading-tight text-white md:text-[56px]",
							titleClassName,
						)}>
						{mobileTitle ? (
							<>
								<span className='md:hidden'>{mobileTitle}</span>
								<span className='hidden md:inline'>{title}</span>
							</>
						) : (
							title
						)}
					</h1>

					{children}
				</div>
			</section>
		</div>
	);
}
