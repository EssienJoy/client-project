"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function HeroSearch() {
	const router = useRouter();
	const [query, setQuery] = useState("");
	const inputRef = useRef<HTMLInputElement>(null);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const trimmed = query.trim();

		if (!trimmed) {
			inputRef.current?.focus();
			return;
		}

		router.push(`/members?query=${encodeURIComponent(trimmed)}`);
	};

	return (
		<form
			role='search'
			onSubmit={handleSubmit}
			className='mx-auto mt-6 flex h-[62px] w-full max-w-[807px] items-center justify-between gap-2 rounded-xl border border-white px-4 lg:mt-8 lg:h-[84px] lg:px-6'>
			<input
				ref={inputRef}
				type='text'
				name='query'
				value={query}
				onChange={(event) => setQuery(event.target.value)}
				placeholder='Search for members'
				aria-label='Search for members'
				className='min-w-0 flex-1 appearance-none border-0 bg-transparent p-1.5 text-[16px] text-white outline-none placeholder:text-white lg:text-[18px]'
			/>
			<button
				type='submit'
				aria-label='Search'
				className='inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10'>
				<Search aria-hidden='true' size={27} />
			</button>
		</form>
	);
}
