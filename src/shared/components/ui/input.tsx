import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/lib/utils";

const inputVariants = cva(
	"w-full min-w-0 text-black outline-none transition-[color,box-shadow] placeholder:text-text-secondary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-error aria-invalid:ring-3 aria-invalid:ring-error/20",
	{
		variants: {
			variant: {
				default: "border border-border",
				filled: "border border-transparent bg-neutral",
				ghost: "border border-transparent bg-transparent",
			},
			size: {
				default: "h-[52px] p-[10px]",
				sm: "h-9 px-2.5 py-1",
				lg: "h-14 px-3",
			},
			text: {
				default: "text-large leading-[28px]",
				medium: "text-medium leading-[28px]",
				small: "text-small leading-[20px]",
			},
			rounded: {
				default: "rounded-xl",
				md: "rounded-md",
				lg: "rounded-2xl",
				none: "rounded-none",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
			text: "default",
			rounded: "default",
		},
	},
);

type InputProps = Omit<React.ComponentProps<"input">, "size"> &
	VariantProps<typeof inputVariants>;

function Input({
	className,
	type,
	variant,
	size,
	text,
	rounded,
	...props
}: InputProps) {
	return (
		<InputPrimitive
			type={type}
			data-slot='input'
			className={cn(inputVariants({ variant, size, text, rounded }), className)}
			{...props}
		/>
	);
}

export { Input, inputVariants };
