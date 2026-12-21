import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/utils";

const buttonVariants = cva(
	`group/button inline-flex shrink-0 items-center 
	justify-center   
	whitespace-nowrap outline-none 
	select-none [&_svg]:pointer-events-none`,
	{
		variants: {
			variant: {
				default:
					"bg-primary text-white hover:bg-primary/80 disabled:pointer-events-none disabled:bg-accent-cta disabled:text-white disabled:opacity-100 disabled:hover:bg-accent-cta",
				primary:
					"bg-primary text-white hover:bg-primary/80 disabled:pointer-events-none disabled:bg-accent-cta disabled:text-white disabled:opacity-100 disabled:hover:bg-accent-cta",
				outline: "border-border border border-solid text-white",
				secondary: `
					text-primary border-radius border 
					`,
				ghost: "",
				destructiveOutline: "border-error text-error",
				link: "text-primary ",
			},
			size: {
				default: "py-[0.625rem] gap-1.5 px-[0.75rem]",
				lg: "py-[1rem] gap-1.5 px-[2rem]",
			},
			text: {
				default: "text-medium",
				lg: "text-[1.75rem]",
			},
			edges: {
				default: "rounded-xl",
				lg: "rounded-[1rem]",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
			text: "default",
			edges: "default",
		},
	},
);

function Button({
	className,
	variant = "default",
	size = "default",
	text = "default",
	edges = "default",
	...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
	return (
		<ButtonPrimitive
			data-slot='button'
			className={cn(buttonVariants({ variant, size, text, className, edges }))}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
