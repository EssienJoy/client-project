"use client";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/shared/components";
import { useState } from "react";

const Search = () => {
	const [search, setSearch] = useState("");

	return (
		<InputGroup className='max-w-xl py-6 mx-auto'>
			<InputGroupInput
				aria-label='Search events'
				onChange={(event) => setSearch(event.target.value)}
				placeholder='Search for members'
				value={search}
			/>
			<InputGroupAddon align='inline-end'>
				<svg
					width='29'
					height='29'
					viewBox='0 0 29 29'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'>
					<path
						d='M13 5.5C17.1421 5.5 20.5 8.85787 20.5 13M21.4882 21.4823L28 28M25 13C25 19.6275 19.6275 25 13 25C6.37258 25 1 19.6275 1 13C1 6.37258 6.37258 1 13 1C19.6275 1 25 6.37258 25 13Z'
						strokeWidth='2'
						strokeLinecap='round'
						strokeLinejoin='round'
						stroke='#F8FAFC'
					/>
				</svg>
			</InputGroupAddon>
		</InputGroup>
	);
};

export default Search;
