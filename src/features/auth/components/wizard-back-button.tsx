import { ArrowLeft } from "lucide-react";

type WizardBackButtonProps = {
	onClick: () => void;
};

export default function WizardBackButton({ onClick }: WizardBackButtonProps) {
	return (
		<button
			type='button'
			onClick={onClick}
			aria-label='Go back to the previous step'
			className='-ml-2 flex size-8 cursor-pointer items-center justify-center rounded-full text-black transition-colors hover:bg-black/5'>
			<ArrowLeft aria-hidden='true' size={24} />
		</button>
	);
}
