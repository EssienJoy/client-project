import { cn } from "@/shared/lib/utils";

export default function Logo({ className }: { className?: string }) {
	return (
		<span className={cn("text-neutral font-bold font-outfit", className)}>
			LOGO
		</span>
	);
}
