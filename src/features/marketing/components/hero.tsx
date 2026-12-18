"use client";
import type { ReactNode } from "react";

import { usePathname } from "next/navigation";
import Container from "@/shared/components/container";
import Image from "next/image";
import Header from "./header";

export default function Hero({ children }: { children: ReactNode }) {
	const isMarketingPage = usePathname() === "/marketing";

	return (
		<section className='pt-6 pb-9 px-1.25 text-white'>
			<Container
				className='relative 
				
			bg-primary backdrop-blur-[26.5px] 
			 isolate overflow-hidden rounded-xl py-6'>
				{isMarketingPage && (
					<Image
						fill
						alt='Banner background image'
						src='/images/banner-img.jpg'
						className='object-cover absolute opacity-20 '
					/>
				)}

				<div
					className='relative z-10 flex flex-col gap-22.5
				pb-10'>
					<Header />
					<section
						aria-labelledby='hero-heading'
						className='max-w-2xl
					mx-auto '>
						{children}
					</section>
				</div>
			</Container>
		</section>
	);
}
