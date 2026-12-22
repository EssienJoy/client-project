"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

type RevealProps = {
	children: ReactNode;
	className?: string;
	delay?: number;
};

export default function Reveal({ children, className, delay = 0 }: RevealProps) {
	const ref = useRef<HTMLDivElement>(null);
	const [shown, setShown] = useState(false);

	useEffect(() => {
		const element = ref.current;

		if (!element) return;

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setShown(true);
						observer.disconnect();
					}
				});
			},
			{ threshold: 0.15 },
		);

		observer.observe(element);

		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			style={{ transitionDelay: shown ? `${delay}ms` : undefined }}
			className={cn(
				"transition-all duration-700 ease-out motion-reduce:transition-none",
				shown
					? "translate-y-0 scale-100 opacity-100"
					: "translate-y-8 scale-[0.97] opacity-0",
				className,
			)}>
			{children}
		</div>
	);
}
