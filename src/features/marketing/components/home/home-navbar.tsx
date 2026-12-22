"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/shared/lib/utils";

const primaryLinks = [
	{ href: "/marketing", label: "Home" },
	{ href: "/events", label: "Events" },
	{ href: "/blog", label: "Blog" },
];

const aboutLinks = [
	{ href: "/marketing#about", label: "About ACC" },
	{ href: "/marketing#mission", label: "Our Mission" },
	{ href: "/register", label: "Become a Member" },
	{ href: "/marketing#leadership", label: "ACC Leaders" },
	{ href: "/marketing#core-values", label: "Ranking Structure" },
];

const secondaryLinks = [
	{ href: "/members", label: "Members" },
	{ href: "/giving", label: "Donate" },
];

export default function HomeNavbar() {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const [isMobileOpen, setIsMobileOpen] = useState(false);
	const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const onScroll = () => setIsScrolled(window.scrollY > 80);

		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });

		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		if (!isDropdownOpen) return;

		const onPointerDown = (event: MouseEvent | TouchEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsDropdownOpen(false);
			}
		};

		document.addEventListener("mousedown", onPointerDown);
		document.addEventListener("touchstart", onPointerDown);

		return () => {
			document.removeEventListener("mousedown", onPointerDown);
			document.removeEventListener("touchstart", onPointerDown);
		};
	}, [isDropdownOpen]);

	useEffect(() => {
		if (!isMobileOpen) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isMobileOpen]);

	const closeMenus = () => {
		setIsDropdownOpen(false);
		setIsMobileOpen(false);
		setIsMobileAboutOpen(false);
	};

	const linkTone = isScrolled
		? "text-primary hover:text-primary/70"
		: "text-white hover:text-white/75";

	const authTone = isScrolled
		? "border-primary/25 text-primary hover:bg-primary/5"
		: "border-white/40 text-white hover:bg-white/10";

	return (
		<>
			<header
				className={cn(
					"z-[100] flex w-full items-center justify-between gap-3 transition-all duration-200 lg:gap-6",
					isScrolled
						? "fixed left-1/2 top-3 w-[94%] max-w-[1180px] -translate-x-1/2 rounded-full border border-white/60 bg-white/90 px-3 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-md sm:px-6"
						: "relative px-4 py-5 sm:px-6 lg:px-12",
				)}>
				<Link
					href='/marketing'
					aria-label='Ambassadors Chaplain Corps home'
					onClick={closeMenus}
					className='shrink-0'>
					<Image
						src='/images/home/logo.png'
						alt='Ambassadors Chaplain Corps'
						width={48}
						height={48}
						priority
						className={cn(
							"rounded-full object-cover transition-all",
							isScrolled ? "size-9 lg:size-10" : "size-10 lg:size-12",
						)}
					/>
				</Link>

				<nav
					aria-label='Primary navigation'
					className='hidden items-center gap-3 md:flex lg:gap-5 xl:gap-8'>
					{primaryLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className={cn(
								"text-[13px] font-medium transition-colors lg:text-[17px] xl:text-[20px]",
								linkTone,
							)}>
							{link.label}
						</Link>
					))}

					<div ref={dropdownRef} className='relative'>
						<button
							type='button'
							onClick={() => setIsDropdownOpen((open) => !open)}
							aria-expanded={isDropdownOpen}
							aria-haspopup='true'
							className={cn(
								"flex items-center gap-1 text-[13px] font-medium transition-colors lg:gap-1.5 lg:text-[17px] xl:text-[20px]",
								linkTone,
							)}>
							About Us
							<ChevronDown
								aria-hidden='true'
								size={14}
								className={cn(
									"transition-transform lg:size-4",
									isDropdownOpen && "rotate-180",
								)}
							/>
						</button>
						<div
							className={cn(
								"absolute left-1/2 top-[calc(100%+12px)] z-[200] flex min-w-[240px] -translate-x-1/2 flex-col overflow-hidden rounded-[14px] bg-white py-1 shadow-[0_18px_45px_rgba(0,0,0,0.18)] transition-all duration-200",
								isDropdownOpen
									? "visible translate-y-0 opacity-100"
									: "pointer-events-none invisible translate-y-2 opacity-0",
							)}>
							{aboutLinks.map((link) => (
								<Link
									key={link.label}
									href={link.href}
									onClick={closeMenus}
									className='block whitespace-nowrap px-4 py-3 text-[13px] font-semibold text-[#111827] transition-colors hover:bg-[#f1f1f1]'>
									{link.label}
								</Link>
							))}
						</div>
					</div>

					{secondaryLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className={cn(
								"text-[13px] font-medium transition-colors lg:text-[17px] xl:text-[20px]",
								linkTone,
							)}>
							{link.label}
						</Link>
					))}
				</nav>

				<div className='hidden items-center gap-2 md:flex lg:gap-3'>
					<Link
						href='/signin'
						className={cn(
							"rounded-[10px] border px-3 py-2.5 text-[13px] font-medium leading-none transition-colors lg:px-5 lg:py-3 lg:text-[16px] xl:px-8 xl:py-4 xl:text-[18px]",
							authTone,
						)}>
						Login
					</Link>
					<Link
						href='/register'
						className={cn(
							"rounded-[10px] border px-3 py-2.5 text-[13px] font-medium leading-none transition-colors lg:px-5 lg:py-3 lg:text-[16px] xl:px-8 xl:py-4 xl:text-[18px]",
							authTone,
						)}>
						Register
					</Link>
				</div>

				<button
					type='button'
					onClick={() => setIsMobileOpen(true)}
					aria-label='Open navigation menu'
					aria-expanded={isMobileOpen}
					aria-controls='home-mobile-menu'
					className={cn(
						"inline-flex items-center justify-center rounded-lg p-2 md:hidden",
						isScrolled ? "text-primary" : "text-white",
					)}>
					<Menu aria-hidden='true' size={28} />
				</button>
			</header>

			<div
				id='home-mobile-menu'
				aria-hidden={!isMobileOpen}
				inert={!isMobileOpen}
				className={cn(
					"fixed inset-0 z-[300] flex h-dvh w-screen flex-col overflow-y-auto bg-white transition-all duration-200 md:hidden",
					isMobileOpen
						? "pointer-events-auto translate-x-0 opacity-100"
						: "pointer-events-none translate-x-full opacity-0",
				)}>
				<div className='sticky top-0 z-10 flex items-center justify-between bg-white px-6 py-5'>
					<Link
						href='/marketing'
						onClick={closeMenus}
						aria-label='Ambassadors Chaplain Corps home'>
						<Image
							src='/images/home/logo.png'
							alt='Ambassadors Chaplain Corps'
							width={40}
							height={40}
							className='size-10 rounded-full object-cover'
						/>
					</Link>
					<button
						type='button'
						onClick={() => setIsMobileOpen(false)}
						aria-label='Close navigation menu'
						className='rounded-lg p-2 text-text-primary hover:bg-neutral'>
						<X aria-hidden='true' size={28} />
					</button>
				</div>

				<nav
					aria-label='Mobile navigation'
					className='flex flex-1 flex-col gap-6 px-6 py-6'>
					{primaryLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							onClick={closeMenus}
							className='text-[28px] font-medium text-[#101828]'>
							{link.label}
						</Link>
					))}

					<div className='flex flex-col'>
						<button
							type='button'
							onClick={() => setIsMobileAboutOpen((open) => !open)}
							aria-expanded={isMobileAboutOpen}
							aria-controls='home-mobile-about-links'
							className='flex w-full items-center justify-between text-left text-[28px] font-medium text-[#101828]'>
							<span>About Us</span>
							<ChevronDown
								aria-hidden='true'
								size={22}
								className={cn(
									"transition-transform",
									isMobileAboutOpen && "rotate-180",
								)}
							/>
						</button>
						<div
							id='home-mobile-about-links'
							className={cn(
								"mt-4 flex-col gap-2.5",
								isMobileAboutOpen ? "flex" : "hidden",
							)}>
							{aboutLinks.map((link) => (
								<Link
									key={link.label}
									href={link.href}
									onClick={closeMenus}
									className='rounded-xl bg-[#f7f8fa] px-4 py-3.5 text-[20px] text-[#374151] transition-colors hover:bg-primary hover:text-white'>
									{link.label}
								</Link>
							))}
						</div>
					</div>

					{secondaryLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							onClick={closeMenus}
							className='text-[28px] font-medium text-[#101828]'>
							{link.label}
						</Link>
					))}
				</nav>

				<div className='flex gap-4 px-6 pb-6 pt-4'>
					<Link
						href='/signin'
						onClick={closeMenus}
						className='flex-1 rounded-[14px] border border-[#94a3b8] px-4 py-4 text-center text-[18px] text-[#101828]'>
						Login
					</Link>
					<Link
						href='/register'
						onClick={closeMenus}
						className='flex-1 rounded-[14px] bg-primary px-4 py-4 text-center text-[18px] font-medium text-white'>
						Register
					</Link>
				</div>
			</div>
		</>
	);
}
