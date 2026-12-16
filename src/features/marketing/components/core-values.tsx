import Container from "@/shared/components/container";

const coreValues = [
	{
		title: "Integrity",
		description:
			"Upholding ethical principles and accountability in all our endeavors.",
	},
	{
		title: "Respect",
		description:
			"Valuing every individual and fostering an inclusive community.",
	},
	{
		title: "Collaboration",
		description:
			"Working together to strengthen relationships and achieve shared goals.",
	},
	{
		title: "Accountability",
		description: "Taking responsibility for our actions and commitments.",
	},
	{
		title: "Innovation",
		description:
			"Seeking thoughtful solutions that improve our community and operations.",
	},
];

export default function CoreValues() {
	return (
		<section
			aria-labelledby='core-values-heading'
			className='py-8 
		rounded-t-[80px]'>
			<Container className='grid gap-y-5 gap-x-20 md:grid-cols-2 md:grid-rows-6'>
				<div className='row-span-1 flex flex-col gap-6'>
					<p
						id='core-values-heading'
						className='flex font-semibold
					text-[1.3125rem] leading-10.5
				 items-center gap-4'>
						<div
							aria-hidden='true'
							className='flex size-9
						text-medium shrink-0 
						items-center justify-center rounded-full bg-primary 
						 text-white'>
							05
						</div>
						<span>Core Values</span>
					</p>

					<p className='leading-7 text-medium '>
						Every feature was created to solve a real challenge in our daily
						operations:
					</p>
				</div>

				{coreValues.map(({ title, description }, index) => (
					<div
						key={index}
						className='row-span-2 flex flex-col items-center 
						justify-center gap-4 rounded-xl bg-primary 
						pt-[86px] pb-[66px] px-[37px] text-white'>
						<svg
							width='32'
							height='29'
							viewBox='0 0 32 29'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'>
							<path
								d='M30.685 4.51266H30.3555C29.6296 4.51266 29.0405 4.49975 29.0418 4.48408C29.0424 4.47456 29.0431 4.46503 29.0431 4.4555C29.0431 1.99485 27.1192 0 24.7462 0C22.3733 0 20.4493 1.99497 20.4493 4.4555C20.4493 4.46503 20.4499 4.47456 20.4506 4.48408C20.452 4.49975 19.8635 4.51266 19.1369 4.51266H13.0074C12.2815 4.51266 11.693 4.49975 11.6937 4.48408C11.6943 4.47456 11.695 4.46503 11.695 4.4555C11.695 1.99485 9.77107 0 7.39812 0C5.02516 0 3.10095 1.99485 3.10095 4.45538C3.10095 4.4649 3.10156 4.47443 3.10228 4.48396C3.10361 4.49963 2.51512 4.51254 1.78857 4.51254H1.31516C0.589098 4.51266 0 5.12363 0 5.87624V27.6364C0 28.3892 0.589098 29 1.31504 29H30.685C31.4109 29 32 28.3892 32 27.6364V5.87624C32 5.12287 31.4109 4.51266 30.685 4.51266ZM7.56229 24.9659C7.56229 25.7187 6.97319 26.3295 6.24724 26.3295H5.2609C4.53435 26.3295 3.94586 25.7187 3.94586 24.9659V23.9432C3.94586 23.1904 4.53435 22.5796 5.2609 22.5796H6.24724C6.97319 22.5796 7.56229 23.1904 7.56229 23.9432V24.9659ZM7.56229 19.1148C7.56229 19.8675 6.97319 20.4783 6.24724 20.4783H5.2609C4.53435 20.4783 3.94586 19.8675 3.94586 19.1148V18.092C3.94586 17.3393 4.53435 16.7284 5.2609 16.7284H6.24724C6.97319 16.7284 7.56229 17.3393 7.56229 18.092V19.1148ZM14.1921 24.9659C14.1921 25.7187 13.6037 26.3295 12.8771 26.3295H11.8908C11.1648 26.3295 10.5757 25.7187 10.5757 24.9659V23.9432C10.5757 23.1904 11.1648 22.5796 11.8908 22.5796H12.8771C13.6037 22.5796 14.1921 23.1904 14.1921 23.9432V24.9659ZM14.1921 19.1148C14.1921 19.8675 13.6037 20.4783 12.8771 20.4783H11.8908C11.1648 20.4783 10.5757 19.8675 10.5757 19.1148V18.092C10.5757 17.3393 11.1648 16.7284 11.8908 16.7284H12.8771C13.6037 16.7284 14.1921 17.3393 14.1921 18.092V19.1148ZM20.8226 24.9659C20.8226 25.7187 20.2335 26.3295 19.5076 26.3295H18.5212C17.7947 26.3295 17.2062 25.7187 17.2062 24.9659V23.9432C17.2062 23.1904 17.7947 22.5796 18.5212 22.5796H19.5076C20.2335 22.5796 20.8226 23.1904 20.8226 23.9432V24.9659ZM20.8226 19.1148C20.8226 19.8675 20.2335 20.4783 19.5076 20.4783H18.5212C17.7947 20.4783 17.2062 19.8675 17.2062 19.1148V18.092C17.2062 17.3393 17.7947 16.7284 18.5212 16.7284H19.5076C20.2335 16.7284 20.8226 17.3393 20.8226 18.092V19.1148ZM20.8226 13.1361C20.8226 13.8888 20.2335 14.4997 19.5076 14.4997H18.5212C17.7947 14.4997 17.2062 13.8888 17.2062 13.1361V12.1134C17.2062 11.36 17.7947 10.7498 18.5212 10.7498H19.5076C20.2335 10.7498 20.8226 11.36 20.8226 12.1134V13.1361ZM27.4525 24.9659C27.4525 25.7187 26.864 26.3295 26.1374 26.3295H25.1511C24.4251 26.3295 23.836 25.7187 23.836 24.9659V23.9432C23.836 23.1904 24.4251 22.5796 25.1511 22.5796H26.1374C26.864 22.5796 27.4525 23.1904 27.4525 23.9432V24.9659ZM27.4525 19.1148C27.4525 19.8675 26.864 20.4783 26.1374 20.4783H25.1511C24.4251 20.4783 23.836 19.8675 23.836 19.1148V18.092C23.836 17.3393 24.4251 16.7284 25.1511 16.7284H26.1374C26.864 16.7284 27.4525 17.3393 27.4525 18.092V19.1148ZM27.4525 13.1361C27.4525 13.8888 26.864 14.4997 26.1374 14.4997H25.1511C24.4251 14.4997 23.836 13.8888 23.836 13.1361V12.1134C23.836 11.36 24.4251 10.7498 25.1511 10.7498H26.1374C26.864 10.7498 27.4525 11.36 27.4525 12.1134V13.1361Z'
								fill='white'
							/>
						</svg>
						<p className='font-bold text-[32px] '>{title}</p>
						<p
							className='text-[21px] leading-7 
						font-inter font-medium text-center'>
							{description}
						</p>
					</div>
				))}
			</Container>
		</section>
	);
}
