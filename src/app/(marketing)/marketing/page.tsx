import {
	AboutSection,
	AimsObjectivesSection,
	BlogSection,
	CoreValuesSection,
	HomeHero,
	IntroGallery,
	JoinCta,
	LeadershipSection,
	MissionSection,
	TargetAreasSection,
	VisionSection,
} from "@/features/marketing/components/home";

export default function MarketingPage() {
	return (
		<div className='bg-white'>
			<HomeHero />
			<main className='flex-1'>
				<IntroGallery />
				<AboutSection />
				<MissionSection />
				<VisionSection />
				<AimsObjectivesSection />
				<CoreValuesSection />
				<TargetAreasSection />
				<LeadershipSection />
				<BlogSection />
				<JoinCta />
			</main>
		</div>
	);
}
