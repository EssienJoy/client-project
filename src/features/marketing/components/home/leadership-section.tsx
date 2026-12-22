import Image from "next/image";
import Link from "next/link";
import styles from "./leadership-section.module.css";

type Leader = {
	id: number;
	name: string;
	title: string;
	state?: string;
	image: string;
};

const leaders: Leader[] = [
	{
		id: 1,
		name: "Chap. Gen. Julianah Enebeli Ebube",
		title: "Commandant General",
		image: "/images/home/leader.jpg",
	},
	{
		id: 2,
		name: "Chap. Jonathan Osarumwese",
		title: "Deputy Commandant General",
		image: "/images/home/leader.jpg",
	},
	{
		id: 3,
		name: "Chap. Adekunle Paul",
		title: "National Secretary",
		image: "/images/home/leader.jpg",
	},
	{
		id: 4,
		name: "Chaplain Stephen Oghogho",
		title: "Director of Logistics & Training",
		image: "/images/home/leader.jpg",
	},
	{
		id: 5,
		name: "Chap. Dr. S. A. Tamisere",
		title: "National Treasurer",
		image: "/images/home/leader.jpg",
	},
	{
		id: 6,
		name: "Chap. Barr. Gimbright Adaigho",
		title: "Legal Adviser",
		image: "/images/home/leader.jpg",
	},
	{
		id: 7,
		name: "Chap. John Ighome",
		title: "Edo State Commandant",
		state: "Edo",
		image: "/images/home/leader.jpg",
	},
	{
		id: 8,
		name: "Chap. Rufus Etimnwoba",
		title: "Oyo State Commandant",
		state: "Oyo",
		image: "/images/home/leader.jpg",
	},
	{
		id: 9,
		name: "Chap. Peter O.",
		title: "Enugu State Commandant",
		state: "Enugu",
		image: "/images/home/leader.jpg",
	},
	{
		id: 10,
		name: "Chap. Emmanuel Okechukwu",
		title: "Anambra State Commandant",
		state: "Anambra",
		image: "/images/home/leader.jpg",
	},
];

export default function LeadershipSection() {
	return (
		<section
			id='leadership'
			aria-labelledby='leadership-heading'
			className='scroll-mt-24 overflow-hidden bg-white py-12 lg:py-16'>
			<div className='mx-auto mb-10 w-[90%] max-w-[900px] text-center'>
				<span className='mb-4 inline-flex rounded-full bg-white px-4.5 py-2.5 text-[11px] font-bold uppercase tracking-[1px] text-primary md:text-[13px] md:tracking-[2px]'>
					NATIONAL LEADERSHIP
				</span>
				<h2
					id='leadership-heading'
					className='font-outfit text-[28px] font-bold text-[#163b38] md:text-[42px] lg:text-[48px]'>
					Meet Our National Leaders
				</h2>
				<p className='mx-auto mt-4 w-[92%] max-w-[700px] font-sans text-[15px] leading-[1.8] text-text-secondary md:text-[18px]'>
					Dedicated men and women committed to providing spiritual leadership,
					humanitarian service, and organizational excellence across Ambassadors
					Chaplain Corps.
				</p>
			</div>

			<div className='relative flex w-full items-center overflow-hidden px-4 py-2 md:px-6'>
				<div className='pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-28' />
				<div className='pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-28' />

				<div className={styles.track}>
					{[0, 1].map((copy) => (
						<div
							key={copy}
							aria-hidden={copy === 1}
							className='flex shrink-0 items-stretch gap-4 pr-4 md:gap-7 md:pr-7'>
							{leaders.map((leader) => (
								<article
									key={`${copy}-${leader.id}`}
									className='group relative flex h-[300px] w-[280px] shrink-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border border-primary/10 bg-white/90 p-5 shadow-[0_15px_45px_rgba(15,92,86,0.08)] backdrop-blur-md transition-shadow hover:shadow-[0_25px_60px_rgba(15,92,86,0.18)] md:h-[320px]'>
									<span
										aria-hidden='true'
										className='absolute -right-14 -top-14 size-52 rounded-full bg-primary/5'
									/>
									<div className='relative z-10 mb-4 size-[82px] shrink-0 overflow-hidden rounded-full border-4 border-white shadow-[0_10px_25px_rgba(15,92,86,0.18)] md:size-[95px]'>
										<Image
											fill
											src={leader.image}
											alt={leader.name}
											sizes='95px'
											className='object-cover'
										/>
									</div>
									<div className='relative z-10 flex w-full flex-col items-center text-center'>
										<h3 className='font-outfit text-[16px] font-bold leading-snug text-[#183b38] md:text-[18px]'>
											{leader.name}
										</h3>
										<span className='mt-1 inline-flex items-center justify-center rounded-full bg-primary px-2.5 py-1 text-center font-sans text-[11px] font-semibold leading-tight text-white transition-colors group-hover:bg-[#13897e] md:text-[13px]'>
											{leader.title}
										</span>
										{leader.state && (
											<span className='mt-1.5 inline-flex items-center rounded-full border border-primary/10 bg-neutral px-3 py-1.5 text-[11px] font-semibold text-primary md:text-[12px]'>
												{leader.state}
											</span>
										)}
									</div>
								</article>
							))}
						</div>
					))}
				</div>
			</div>

			<div className='mt-8 flex justify-center'>
				<Link
					href='/members'
					className='inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-primary/85'>
					View All Leaders
				</Link>
			</div>
		</section>
	);
}
