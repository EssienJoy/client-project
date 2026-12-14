import { ChevronDown } from "lucide-react";

import { Hero } from "@/features/marketing/components";
import MembersDirectory from "@/features/marketing/components/members-directory";
import Container from "@/shared/components/container";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@/shared/components";

export default function MembersPage() {
	return (
		<>
			<Hero>
				<div className='flex max-w-3xl flex-col items-center gap-6 text-center'>
					<h1 id='hero-heading'>Our Members</h1>
					<form action='' className='w-full'>
						<InputGroup
							className='mx-auto py-6 px-2 max-w-xl
					 overflow-hidden rounded-xl border-border'>
							<InputGroupButton
								variant='outline'
								type='submit'
								aria-label='Filter members'
								size='sm'
								className=' !bg-[#F2F4F6] px-5 !text-text-secondary'>
								<span>Filter</span>
								<ChevronDown aria-hidden='true' size={18} />
							</InputGroupButton>
							<InputGroupInput
								aria-label='Search members'
								placeholder='Search by name, ID, role, or unit'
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
										stroke-width='2'
										stroke-linecap='round'
										stroke-linejoin='round'
										stroke='#F8FAFC'
									/>
								</svg>
							</InputGroupAddon>
						</InputGroup>
					</form>
				</div>
			</Hero>
			<main className='bg-white py-8'>
				<Container>
					<MembersDirectory />
				</Container>
			</main>
		</>
	);
}
