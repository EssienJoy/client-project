import Link from "next/link";
import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/components/ui/button";

type StyledLinkProps = ComponentProps<typeof Link> &
	VariantProps<typeof buttonVariants>;

export default function StyledLink({
	className,
	variant = "default",
	size = "default",
	text = "default",
	edges = "default",
	...props
}: StyledLinkProps) {
	return (
		<Link
			className={cn(buttonVariants({ variant, size, text, edges }), className)}
			{...props}
		/>
	);
}
