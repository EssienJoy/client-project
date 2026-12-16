import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/shared/components";
import StyledLink from "@/shared/components/ui/styled-link";

export default function EventsLayout({ children }: { children: ReactNode }) {
	return (
		<>
			{children}
			<section className='my-6'>
				<Container
					className='flex  flex-col-reverse sm:flex-row
					  gap-12'>
					<div className='flex sm:w-1/2 flex-col gap-12'>
						<h1>Be Accounted For</h1>
						<h3>
							Attendance is not just recorded — it reflects commitment,
							discipline, and participation in the mission.
						</h3>
						<StyledLink href='/' size='lg'>
							Confirm participation
						</StyledLink>
					</div>
					<div className='relative sm:w-1/2 aspect-square'>
						<Image
							alt='Confirm Application'
							src='/images/event2.jpg'
							fill
							className='object-cover absolute rounded-xl'
						/>
					</div>
				</Container>
			</section>
		</>
	);
}
