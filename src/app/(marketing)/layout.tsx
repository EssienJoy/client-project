import type { ReactNode } from "react";
import { Footer } from "@/features/marketing/components";

export default function MarketingLayout({ children }: { children: ReactNode }) {
	return (
		<>
			{/* <Hero /> */}
			{children}
			<Footer />
		</>
	);
}
