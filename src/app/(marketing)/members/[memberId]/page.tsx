import Image from "next/image";
import { notFound } from "next/navigation";

import { members } from "@/features/marketing/data/members";
import { Hero } from "@/features/marketing/components";
import Container from "@/shared/components/container";
import StyledLink from "@/shared/components/ui/styled-link";

type MemberPageProps = {
	params: Promise<{ memberId: string }>;
};

export function generateStaticParams() {
	return members.map((member) => ({ memberId: String(member.id) }));
}

export default async function MemberPage({ params }: MemberPageProps) {
	const { memberId } = await params;
	const member = members.find((item) => String(item.id) === memberId);

	if (!member) {
		notFound();
	}

	return (
		<>
			<Hero>
				<div className='mx-auto grid w-full place-items-center px-4 py-8 text-center'>
					<h1 id='hero-heading' className='max-w-3xl break-words'>
						{member.name}
					</h1>
				</div>
			</Hero>

			<main className='bg-white py-8'>
				<Container>
					<section
						aria-label={`${member.name} profile`}
						className='grid gap-6 overflow-hidden
						 md:grid-cols-2 md:gap-8'>
						<div
							className='p-2 rounded-xl flex flex-col
						 gap-[39px]'>
							<div
								className='relative min-h-72 overflow-hidden
							grid items-end
							rounded-xl md:min-h-[373px]'>
								<Image
									fill
									src='/images/members.jpg'
									alt={`Portrait of ${member.name}`}
									className='object-cover object-top'
								/>

								<div className='rounded-tl-xl rounded-bl-xl bg-white p-2 z-20 self-end justify-self-end'>
									<p
										className='font-bold text-[1.3125rem]
									leading-[30px] text-text-primary'>
										{member.name}
									</p>
									<p
										className='font-inter text-medium leading-[28px]
									text-text-primary'>
										{member.role}
									</p>
								</div>
							</div>
							<p className='font-inter text-medium leading-[26px] '>
								A dedicated member actively contributing to operational
								coordination and community development within the system.
							</p>

							<div>
								<p
									className='font-inter
								flex flex-col gap-2 text-large leading-[28px] text-text-primary'>
									<span
										className=' font-semibold
									 '>
										Phone Number:
									</span>
									<span className=''>+ (123) 1800-567-8990</span>
								</p>

								<ul className='mt-5 grid grid-cols-2 gap-4'>
									<li
										className=' font-inter text-large leading-[28px]
									 text-text-primary flex  flex-col
									 '>
										<span className=' font-semibold'> Role:</span>
										<span>Unit Coordinator</span>
									</li>
									<li
										className=' font-inter text-large leading-[28px]
									 text-text-primary flex
									 flex-col'>
										<span className=' font-semibold'> Role:</span>
										<span>Unit Coordinator</span>
									</li>
									<li
										className=' font-inter text-large leading-[28px]
									 text-text-primary flex
									 flex-col'>
										<span className=' font-semibold'> Role:</span>
										<span>Unit Coordinator</span>
									</li>
									<li
										className=' font-inter text-large leading-[28px]
									 text-text-primary flex
									 flex-col'>
										<span className=' font-semibold'> Role:</span>
										<span>Unit Coordinator</span>
									</li>
								</ul>
							</div>
						</div>
						<div
							className='flex
						bg-white flex-col gap-4 justify-center
						 px-[1rem] py-[2.25rem] rounded-xl'>
							<h4>
								Daniel actively contributes to operational coordination and
								maintains consistent participation across system activities.
							</h4>
							<ul className='grid grid-cols-3 gap-3'>
								<li
									className='bg-neutral border-border
								rounded-xl border-[0.5px] p-2'>
									<svg
										width='24'
										height='24'
										viewBox='0 0 24 24'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'>
										<path
											d='M15.8438 20.2035C15.4688 20.2035 15.1875 19.899 15.1875 19.524V16.1955C15.1875 15.8205 15.4688 15.5392 15.8438 15.5392H19.1722C19.5472 15.5392 19.8517 15.8205 19.8517 16.1955V19.524C19.8517 19.899 19.5472 20.2035 19.1722 20.2035H15.8438ZM19.1722 16.1955H15.8438V19.524H19.1722V16.1955ZM22.5 2.25C23.3205 2.25 24 2.9295 24 3.75V22.5C24 23.3205 23.3205 24 22.5 24H1.5C0.6795 24 0 23.3205 0 22.5V3.75C0 2.9295 0.6795 2.25 1.5 2.25H7.5V0.75C7.5 0.32775 7.8285 0 8.25 0C8.6715 0 9 0.3285 9 0.75V2.25H15V0.75C15 0.32775 15.3285 0 15.75 0C16.1715 0 16.5 0.3285 16.5 0.75V2.25H22.5ZM1.5 22.5H22.5V3.75H16.5V4.5C16.5 4.92225 16.1715 5.25 15.75 5.25C15.3285 5.25 15 4.9215 15 4.5V3.75H9V4.5C9 4.92225 8.6715 5.25 8.25 5.25C7.8285 5.25 7.5 4.9215 7.5 4.5V3.75H1.5V22.5Z'
											fill='#185656'
										/>
									</svg>
									<p
										className='text-primary text-2xl
									leading-[43px] font-medium'>
										18+
									</p>
									<p
										className='text-text-secondary
									text-medium leading-none
									font-inter font-medium'>
										Events Participated
									</p>
								</li>
							</ul>
							<div>
								<h3>Responsibility Scope</h3>
								<h4>
									Coordinates unit activities, oversees participation, and
									ensures operational alignment within assigned group.
								</h4>
							</div>
						</div>
					</section>
				</Container>
			</main>
		</>
	);
}
