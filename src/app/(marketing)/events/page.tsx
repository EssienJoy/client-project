import { EventView, Hero, Search } from "@/features/marketing/components";

const page = () => {
	return (
		<>
			<Hero>
				<div
					className='max-w-3xl 
                flex flex-col items-center sm:gap-9'>
					<h3
						className='text-neutral
						sm:border-border
                        sm:flex items-center gap-5 sm:border sm:border-solid rounded-xl
                    px-8 py-2'>
						<span className='bg-neutral w-5 h-5 rounded-full'></span>
						Events
					</h3>
					<h1
						id='hero-heading'
						className='text-center
					hidden sm:block'>
						Gatherings That Strengthen Our Mission
					</h1>
					<Search />
				</div>
			</Hero>
			<main>
				<EventView />
			</main>
		</>
	);
};

export default page;
