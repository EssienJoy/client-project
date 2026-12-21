import { cn } from "@/shared/lib/utils";

const steps = [1, 2, 3, 4];

type WizardProgressProps = {
	currentStep: number;
};

export default function WizardProgress({ currentStep }: WizardProgressProps) {
	return (
		<div
			role='progressbar'
			aria-label='Registration progress'
			aria-valuemin={1}
			aria-valuemax={steps.length}
			aria-valuenow={currentStep}
			aria-valuetext={`Step ${currentStep} of ${steps.length}`}
			className='mb-8 flex gap-3'>
			{steps.map((step) => (
				<span
					key={step}
					className={cn(
						"h-1 w-[50px] rounded-[10px] transition-colors md:w-20",
						step < currentStep
							? "bg-success"
							: step === currentStep
								? "bg-[#0F5C56]"
								: "bg-[#D9D9D9]",
					)}
				/>
			))}
		</div>
	);
}
