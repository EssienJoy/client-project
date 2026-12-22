import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type HomeContainerProps = {
	children: ReactNode;
	className?: string;
};

export default function HomeContainer({
	children,
	className,
}: HomeContainerProps) {
	return (
		<div
			className={cn(
				"mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
				className,
			)}>
			{children}
		</div>
	);
}
