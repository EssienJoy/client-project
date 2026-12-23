"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, ChevronDown, Search } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { members, type MemberDepartment } from "../data/members";
import HomeContainer from "./home/home-container";
import PageHero from "./home/page-hero";

type DepartmentFilter = "all" | MemberDepartment;

const departmentOptions: { value: DepartmentFilter; label: string }[] = [
	{ value: "all", label: "All Members" },
	{ value: "National Executive", label: "National Executive" },
	{ value: "Board of Trustees", label: "Board of Trustees" },
];

const tabs = [
	{ label: "Past Members", href: "/members", active: true },
	{
		label: "Present Officers and Excos",
		href: "/marketing#leadership",
		active: false,
	},
	{ label: "ACC Ranking", href: "/marketing#core-values", active: false },
];

const filterLabels: Record<DepartmentFilter, string> = {
	all: "Filter",
	"National Executive": "Executive",
	"Board of Trustees": "Trustees",
};

export default function MembersDirectory() {
	const searchParams = useSearchParams();
	const [query, setQuery] = useState(
		() => searchParams.get("query")?.trim() ?? "",
	);
	const [departmentFilter, setDepartmentFilter] =
		useState<DepartmentFilter>("all");
	const [isFilterOpen, setIsFilterOpen] = useState(false);
	const filterRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isFilterOpen) return;

		const handlePointerDown = (event: MouseEvent | TouchEvent) => {
			if (
				filterRef.current &&
				!filterRef.current.contains(event.target as Node)
			) {
				setIsFilterOpen(false);
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setIsFilterOpen(false);
		};

		document.addEventListener("mousedown", handlePointerDown);
		document.addEventListener("touchstart", handlePointerDown);
		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("mousedown", handlePointerDown);
			document.removeEventListener("touchstart", handlePointerDown);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [isFilterOpen]);

	const normalizedQuery = query.trim().toLowerCase();
	const isFiltering = normalizedQuery.length > 0 || departmentFilter !== "all";

	const filteredMembers = members.filter((member) => {
		const matchesDepartment =
			departmentFilter === "all" || member.department === departmentFilter;
		const matchesSearch =
			!normalizedQuery ||
			[
				member.name,
				member.membershipId,
				member.role,
				member.department,
				member.status,
			].some((value) => value.toLowerCase().includes(normalizedQuery));

		return matchesDepartment && matchesSearch;
	});

	const handleSearchSubmit = (formEvent: FormEvent<HTMLFormElement>) => {
		formEvent.preventDefault();
	};

	const clearFilters = () => {
		setQuery("");
		setDepartmentFilter("all");
		setIsFilterOpen(false);
	};

	return (
		<div className='min-h-screen bg-white'>
			<PageHero
				title='Our Members'
				titleClassName='text-[32px] font-semibold md:text-[38px]'>
				<form
					role='search'
					onSubmit={handleSearchSubmit}
					className='mx-auto flex h-[62px] w-full max-w-[807px] items-center justify-between gap-3 rounded-xl border border-white px-3 sm:px-4 lg:h-[84px]'>
					<div ref={filterRef} className='relative hidden shrink-0 md:block'>
						<button
							type='button'
							onClick={() => setIsFilterOpen((open) => !open)}
							aria-expanded={isFilterOpen}
							aria-haspopup='listbox'
							aria-label={`Filter members. Current filter: ${filterLabels[departmentFilter]}`}
							className='flex h-[50px] w-[184px] items-center justify-between gap-2 rounded-xl bg-white px-4 font-sans text-[18px] font-medium text-[#101828] transition-colors hover:bg-neutral lg:h-[58px] lg:text-[20px]'>
							<span className='truncate'>
								{filterLabels[departmentFilter]}
							</span>
							<ChevronDown
								aria-hidden='true'
								size={20}
								className={cn(
									"shrink-0 transition-transform",
									isFilterOpen && "rotate-180",
								)}
							/>
						</button>

						<div
							role='listbox'
							aria-label='Filter members by department'
							className={cn(
								"absolute left-0 top-[calc(100%+10px)] z-50 w-[240px] rounded-xl border border-border bg-white p-1.5 text-left shadow-[0_18px_45px_rgba(0,0,0,0.18)] transition-all duration-150",
								isFilterOpen
									? "visible translate-y-0 opacity-100"
									: "pointer-events-none invisible translate-y-1 opacity-0",
							)}>
							{departmentOptions.map((option) => {
								const isActive = departmentFilter === option.value;

								return (
									<button
										key={option.value}
										type='button'
										role='option'
										aria-selected={isActive}
										onClick={() => {
											setDepartmentFilter(option.value);
											setIsFilterOpen(false);
										}}
										className={cn(
											"flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left font-sans text-[15px] transition-colors",
											isActive
												? "bg-primary text-white"
												: "text-text-primary hover:bg-neutral",
										)}>
										{option.label}
										{isActive ? (
											<Check aria-hidden='true' size={16} />
										) : null}
									</button>
								);
							})}
						</div>
					</div>

					<input
						type='text'
						name='query'
						value={query}
						onChange={(changeEvent) => setQuery(changeEvent.target.value)}
						placeholder='Search for members'
						aria-label='Search for members'
						className='min-w-0 flex-1 appearance-none border-0 bg-transparent p-1.5 font-sans text-[16px] text-white outline-none placeholder:text-white lg:text-[18px]'
					/>
					<button
						type='submit'
						aria-label='Search members'
						className='inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10'>
						<Search aria-hidden='true' size={26} />
					</button>
				</form>
			</PageHero>

			<main className='pb-6'>
				<HomeContainer>
					<nav
						aria-label='Member categories'
						className='flex flex-wrap items-center gap-x-8 gap-y-3 py-5 lg:py-6'>
						{tabs.map((tab) =>
							tab.active ? (
								<span
									key={tab.label}
									aria-current='page'
									className='font-sans text-small font-bold text-primary'>
									{tab.label}
								</span>
							) : (
								<Link
									key={tab.label}
									href={tab.href}
									className='font-sans text-small text-text-secondary transition-colors hover:text-primary'>
									{tab.label}
								</Link>
							),
						)}
					</nav>

					<section aria-labelledby='members-heading' className='pb-8 lg:pb-12'>
						<div className='flex flex-col gap-3.5'>
							<div className='flex flex-wrap items-center justify-between gap-3'>
								<h2
									id='members-heading'
									className='font-sans text-[32px] font-semibold uppercase leading-tight text-text-primary sm:text-[38px] lg:text-[45px]'>
									Past Officers
								</h2>

								{isFiltering ? (
									<button
										type='button'
										onClick={clearFilters}
										className='inline-flex h-10 items-center justify-center rounded-xl border border-border bg-white px-4 font-sans text-small font-semibold text-primary transition-colors hover:bg-neutral'>
										Clear filters
									</button>
								) : null}
							</div>

							<div className='flex flex-wrap items-center justify-between gap-2'>
								<p className='font-sans text-[15px] font-medium leading-relaxed text-text-primary sm:text-[18px] lg:text-[20px] lg:leading-7'>
									A. THE PROMOTERS AND/OR SUBSCRIBERS TO THE MEMO AND ARTICLES
									OF ASSOCIATION ARE:
								</p>
								{isFiltering ? (
									<p
										role='status'
										aria-live='polite'
										className='font-sans text-small text-text-secondary'>
										Showing {filteredMembers.length} of {members.length} members
									</p>
								) : null}
							</div>
						</div>

						{filteredMembers.length > 0 ? (
							<div className='mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6'>
								{filteredMembers.map((member) => (
									<article
										key={member.id}
										className='flex h-full flex-col rounded-[18px] border border-border bg-white p-2.5 shadow-[0_4px_24px_rgba(25,28,30,0.04)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(25,28,30,0.1)]'>
										<div className='relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-neutral lg:aspect-auto lg:h-[262px]'>
											<Image
												fill
												src={
													member.image ??
													"/images/pages/member-placeholder.jpeg"
												}
												alt={`Portrait of ${member.name}`}
												sizes='(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'
												className='object-cover'
											/>
										</div>

										<div className='flex flex-1 flex-col px-2.5 pb-2 pt-4 text-left'>
											<h3 className='font-sans text-[21px] font-semibold leading-snug text-text-primary lg:text-[24px]'>
												{member.name}
											</h3>
											<p className='mt-2.5 font-sans text-[14px] text-text-secondary'>
												{member.membershipId}
											</p>
											<p className='font-sans text-[14px] capitalize text-text-secondary'>
												{member.status}
											</p>

											<div className='mt-auto pt-5'>
												<Link
													href={`/members/${member.id}`}
													className='inline-flex h-12 w-full items-center justify-center rounded-[10px] bg-primary px-4 font-sans text-[15px] font-medium text-white transition-colors hover:bg-primary/90 sm:w-[85%]'>
													View Profile
												</Link>
											</div>
										</div>
									</article>
								))}
							</div>
						) : (
							<div className='mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-neutral/60 px-6 py-14 text-center lg:mt-10'>
								<span className='flex size-14 items-center justify-center rounded-full bg-white text-text-secondary shadow-sm'>
									<Search aria-hidden='true' size={26} />
								</span>
								<p className='font-sans text-[18px] font-semibold text-text-primary'>
									No members found
								</p>
								<p className='max-w-sm font-sans text-medium text-text-secondary'>
									Try adjusting your search or filter to find who you&apos;re
									looking for.
								</p>
								<button
									type='button'
									onClick={clearFilters}
									className='mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 font-sans text-[15px] font-semibold text-white transition-colors hover:bg-primary/90'>
									Clear search
								</button>
							</div>
						)}
					</section>
				</HomeContainer>
			</main>
		</div>
	);
}
