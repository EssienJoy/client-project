"use client";

import { useState } from "react";
import Image from "next/image";

import { Button, StyledLink } from "@/shared/components";

type MemberDepartment = "National Executive" | "Board of Trustees";

type Member = {
	id: number;
	name: string;
	role: string;
	department: MemberDepartment;
	pastOfficer: boolean;
};

const memberViews = [
	"Past Members",
	"Present Officers And Excos",
	"Board of Trustees",
] as const;
type MemberView = (typeof memberViews)[number];

const members: Member[] = [
	{
		id: 1,
		name: "Chap. Gen. Julianah Enebeli Ebube",
		role: "Commandant General, CODEBASE",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 2,
		name: "Memary John",
		role: "Youth Programs",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 3,
		name: "Memo Member",
		role: "Education & Training",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 4,
		name: "Memo Gracious",
		role: "Events & Fellowship",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 5,
		name: "Huwan Xienpi",
		role: "Community Care",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 6,
		name: "John Grace",
		role: "Member Support",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 7,
		name: "Member",
		role: "Trustee",
		department: "Board of Trustees",
		pastOfficer: false,
	},
];

function MemberCards({ members }: { members: Member[] }) {
	if (members.length === 0) {
		return (
			<p className='rounded-xl border border-dashed border-border px-6 py-8 text-text-secondary'>
				No members listed yet.
			</p>
		);
	}

	return (
		<div className='grid gap-5 sm:grid-cols-4 '>
			{members.map((member) => (
				<article
					key={member.id}
					className='overflow-hidden rounded-2xl
					text-secondary bg-neutral border border-border 
					shadow-[0px_4px_24px_0px_#191C1E0A] p-2
					flex flex-col justify-between gap-5'>
					<div>
						<div
							className='relative h-64 aspect-square
					 overflow-hidden bg-neutral rounded-3xl'>
							<Image
								fill
								src='/images/members.jpg'
								alt={`Portrait of ${member.name}`}
								className='object-cover object-top'
							/>
						</div>
						<div>
							<h3 className='text-2xl leading-10 text-text-primary'>
								{member.name}
							</h3>
							<p
								className='mt-2 text-small font-inter text-text-primary
							leading-7'>
								{member.role}
							</p>
							<p className='mt-1 text-small text-primary'>
								{member.department}
							</p>
						</div>
					</div>

					<div>
						<StyledLink href='#' size='sm' className='w-full'>
							View profile
						</StyledLink>
					</div>
				</article>
			))}
		</div>
	);
}

export default function MembersDirectory() {
	const [activeView, setActiveView] = useState<MemberView>(
		"Present Officers And Excos",
	);
	const visibleMembers = members.filter((member) => {
		if (activeView === "Past Members") return member.pastOfficer;

		const department =
			activeView === "Board of Trustees"
				? "Board of Trustees"
				: "National Executive";

		return member.department === department && !member.pastOfficer;
	});

	return (
		<section aria-labelledby='members-heading'>
			<div
				role='group'
				aria-label='Filter members by department'
				className='mb-8 flex flex-wrap items-center gap-3'>
				{memberViews.map((view) => (
					<Button
						key={view}
						type='button'
						variant='ghost'
						aria-pressed={activeView === view}
						onClick={() => setActiveView(view)}>
						{view}
					</Button>
				))}
			</div>

			<h2 id='members-heading' className='mb-6 text-text-primary'>
				{activeView}
			</h2>
			<MemberCards members={visibleMembers} />
		</section>
	);
}
