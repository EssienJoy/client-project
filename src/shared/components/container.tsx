import type { ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type ContainerProps = {
	children: ReactNode;
	className?: string;
};

export default function Container({ children, className }: ContainerProps) {
	return (
		<div className={cn("mx-auto w-full max-w-7xl px-3  ", className)}>
			{children}
		</div>
	);
}
