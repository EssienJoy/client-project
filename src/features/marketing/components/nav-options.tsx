"use client";

import { StyledLink } from "@/shared/components";
import { usePathname } from "next/navigation";

type NavOptionsProps = {
	onNavigate?: () => void;
};

const links = [
	{
		url: "/marketing",
		text: "Home",
	},
	{
		url: "/event",
		text: "Events",
	},
	{
		url: "/blog",
		text: "Blogs",
	},
	{
		url: "/resources",
		text: "Resources",
	},
	{
		url: "/members",
		text: "Members",
	},
	{
		url: "/giving",
		text: "Giving",
	},
];
const NavOptions = ({ onNavigate }: NavOptionsProps) => {
	const pathname = usePathname();

	return (
		<>
			<nav
				aria-label='Primary navigation'
				className='flex
			flex-col sm:flex-row items-start sm:items-center 
			gap-8 '>
				{links.map((link) => (
					<StyledLink
						variant='ghost'
						className={`text-xl leading-7.5 ${
							pathname === link.url ? "text-[#0052CC]" : "text-text-primary"
						}`}
						key={link.url}
						aria-current={pathname === link.url ? "page" : undefined}
						onClick={onNavigate}
						href={link.url}>
						{link.text}
					</StyledLink>
				))}
			</nav>
			<div className='mt-13 sm:mt-0 grid-cols-2 gap-4 grid'>
				<StyledLink
					variant='outline'
					className=' text-text-secondary '
					onClick={onNavigate}
					href='/login'>
					Login
				</StyledLink>
				<StyledLink
					className='text-text-secondary'
					variant='outline'
					onClick={onNavigate}
					href='/register'>
					Register
				</StyledLink>
			</div>
		</>
	);
};

export default NavOptions;
