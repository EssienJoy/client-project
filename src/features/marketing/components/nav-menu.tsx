"use client";

import Logo from "@/shared/components/logo";
import NavOptions from "./nav-options";
import { Button, Container } from "@/shared/components";

type NavMenuProps = {
	isOpen: boolean;
	onClose: () => void;
};

const NavMenu = ({ isOpen, onClose }: NavMenuProps) => {
	return (
		<section
			id='mobile-navigation-menu'
			aria-hidden={!isOpen}
			inert={!isOpen}
			className={`fixed bg-neutral top-0 left-0 z-50 h-dvh w-full
				 overflow-y-auto overscroll-contain 
				  py-6 transition-transform duration-300 ease-in-out
				   motion-reduce:transition-none sm:hidden ${
							isOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
						}`}>
			<Container className='flex flex-col gap-6 '>
				<div className='flex items-center justify-between'>
					<Logo className='text-primary' />
					<Button
						type='button'
						variant='ghost'
						aria-label='Close navigation menu'
						onClick={onClose}>
						<svg
							className='size-6'
							width='24'
							height='24'
							viewBox='0 0 24 24'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'>
							<path
								d='M18 6L6 18M6 6L18 18'
								stroke='#333333'
								strokeWidth='2'
								strokeLinecap='round'
							/>
						</svg>
					</Button>
				</div>
				<NavOptions onNavigate={onClose} />
			</Container>
		</section>
	);
};

export default NavMenu;
