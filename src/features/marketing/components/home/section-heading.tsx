import { cn } from "@/shared/lib/utils";

type SectionHeadingProps = {
	number: string;
	title: string;
	id?: string;
	tone?: "light" | "dark";
};

export default function SectionHeading({
	number,
	title,
	id,
	tone = "dark",
}: SectionHeadingProps) {
	return (
		<div className='flex items-center gap-4'>
			<span
				aria-hidden='true'
				className='flex size-11 shrink-0 items-center justify-center rounded-full bg-primary font-outfit text-[18px] font-semibold text-white sm:size-[60px] sm:text-[24px] lg:size-[76px] lg:text-[28px]'>
				{number}
			</span>
			<h3
				id={id}
				className={cn(
					"font-outfit text-[21px] font-semibold leading-tight lg:text-[28px]",
					tone === "light" ? "text-white" : "text-text-primary",
				)}>
				{title}
			</h3>
		</div>
	);
}
