import {
	About,
	ClosingSection,
	CoreValues,
	Hero,
	MissionVision,
	OrganizationImageGrid,
} from "@/features/marketing/components";
import { GallerySection } from "@/features/marketing/components/organization-gallery";
import { aimsAndObjectivesImages } from "@/features/marketing/lib/constants";

import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/shared/components";

export default function MarketingPage() {
	return (
		<>
			<Hero>
				<div
					className='flex flex-col
					 justify-center items-center 
				gap-8'>
					<p
						id='hero-heading'
						className='text-[2.5rem]
					text-center leading-none text-neutral font-extrabold'>
						A Platform Born From Purpose, For Our People
					</p>
					<p
						className='
					leading-7 text-medium font-inter text-center text-neutral '>
						We exist to serve, connect, and empower our members. Our all-in-one
						platform brings our community together, strengthens our mission, and
						ensures no one is left behind.
					</p>
					<InputGroup className=''>
						<InputGroupInput placeholder='Search for members' />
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
				</div>
			</Hero>
			<main className='flex-1'>
				<OrganizationImageGrid />
				<About />
				<MissionVision />
				<GallerySection
					number='04'
					title='Aims and Objectives'
					galleryImages={aimsAndObjectivesImages}
				/>
				<CoreValues />
				<GallerySection
					number='06'
					title='Target areas and 
						populations served'
					description='Ambassadors Chaplain Corps operates nationwide and beyond the borders of Nigeria, focusing on:'
					galleryImages={aimsAndObjectivesImages}
				/>
				<ClosingSection />
			</main>
		</>
	);
}
