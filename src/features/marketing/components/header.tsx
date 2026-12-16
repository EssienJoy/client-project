"use client";
import Link from "next/link";
import Container from "@/shared/components/container";
import Logo from "@/shared/components/logo";
import NavOptions from "./nav-options";
import { Button } from "@/shared/components";
import { useState } from "react";
import NavMenu from "./nav-menu";

export default function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const onMenuToggle = () => setIsMenuOpen((open) => !open);

	return (
		<header className=''>
			<Container className='flex items-center justify-between gap-4'>
				<Link
					href='/marketing'
					aria-label='Platform home'
					className='font-heading text-h4'>
					<Logo />
				</Link>
				<NavMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

				<div className='sm:hidden'>
					<Button
						type='button'
						variant='ghost'
						aria-label={
							isMenuOpen ? "Close navigation menu" : "Open navigation menu"
						}
						aria-expanded={isMenuOpen}
						aria-controls='mobile-navigation-menu'
						onClick={onMenuToggle}>
						<svg
							className='size-6'
							width='24'
							height='24'
							viewBox='0 0 24 24'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'>
							<path
								d='M3 18H21V16H3V18ZM3 13H21V11H3V13ZM3 6V8H21V6H3Z'
								fill='#F8FAFC'
							/>
						</svg>
					</Button>
				</div>
				<div className='hidden sm:flex justify-between grow'>
					<NavOptions />
				</div>
			</Container>
		</header>
	);
}
