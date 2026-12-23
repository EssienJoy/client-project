type NigeriaFlagProps = {
	className?: string;
};

export default function NigeriaFlag({
	className = "h-4 w-6",
}: NigeriaFlagProps) {
	return (
		<svg
			viewBox='0 0 36 24'
			className={className}
			aria-hidden='true'
			focusable='false'>
			<rect width='12' height='24' fill='#008751' />
			<rect x='12' width='12' height='24' fill='#ffffff' />
			<rect x='24' width='12' height='24' fill='#008751' />
		</svg>
	);
}
