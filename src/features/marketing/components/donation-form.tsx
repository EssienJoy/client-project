"use client";

import { useState, type FormEvent } from "react";
import { CreditCard } from "lucide-react";

import {
	Button,
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
	Input,
} from "@/shared/components";
import { cn } from "@/shared/lib/utils";

type GivingFrequency = "one-time" | "monthly";

const frequencies: { value: GivingFrequency; label: string }[] = [
	{ value: "one-time", label: "One-time" },
	{ value: "monthly", label: "Monthly" },
];

const fieldClassName = "h-11 rounded-xl border-border bg-white px-3";

const labelClassName = "text-small font-semibold text-text-primary";

export default function DonationForm() {
	const [frequency, setFrequency] = useState<GivingFrequency>("one-time");
	const [confirmation, setConfirmation] = useState<string | null>(null);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const form = event.currentTarget;
		const data = new FormData(form);
		const name = String(data.get("name") ?? "").trim();
		const amount = String(data.get("amount") ?? "").trim();
		const cadence = frequency === "monthly" ? "monthly" : "one-time";

		setConfirmation(
			`Thank you${name ? `, ${name}` : ""}! Your ${cadence} contribution of ${amount} has been received.`,
		);
		form.reset();
	};

	return (
		<Card className='md:absolute md:-top-30 md:left-10'>
			<form
				onSubmit={handleSubmit}
				onChange={() => setConfirmation(null)}
				className='flex flex-col'>
				<CardContent className='grid gap-5'>
					<fieldset className='grid gap-2 border-0 p-0'>
						<div className='grid grid-cols-2 gap-1'>
							{frequencies.map(({ value, label }) => {
								const isActive = frequency === value;

								return (
									<Button
										key={value}
										type='button'
										variant={isActive ? "default" : "ghost"}
										aria-pressed={isActive}
										onClick={() => setFrequency(value)}
										className={cn(
											"h-10 rounded-lg",
											!isActive &&
												"text-text-secondary hover:bg-white hover:text-text-primary",
										)}>
										{label}
									</Button>
								);
							})}
						</div>
						<input type='hidden' name='frequency' value={frequency} />
					</fieldset>

					<div className='grid gap-2'>
						<label htmlFor='donor-name' className={labelClassName}>
							Personal Info
						</label>

						<div className='grid grid-cols-2 gap-4'>
							<Input
								id='firstname'
								name='firstname'
								type='text'
								autoComplete='firsname'
								placeholder='First Name'
								required
								className={fieldClassName}
							/>
							<Input
								id='lastname'
								name='lastname'
								type='text'
								autoComplete='lastname'
								placeholder='Last Name'
								required
								className={fieldClassName}
							/>
						</div>
					</div>

					<Input
						id='donor-email'
						name='email'
						type='email'
						autoComplete='email'
						placeholder='you@example.com'
						required
						className={fieldClassName}
					/>

					<Input
						id='donor-phone'
						name='phone'
						type='tel'
						autoComplete='tel'
						placeholder='+234 800 000 0000'
						required
						className={fieldClassName}
					/>

					<Input
						id='donor-amount'
						name='amount'
						type='number'
						inputMode='decimal'
						min={1}
						step='0.01'
						placeholder='0.00'
						required
						className={fieldClassName}
					/>

					<fieldset className='grid gap-3 border-0 p-0'>
						<legend
							className={cn(labelClassName, "mb-1 flex items-center gap-2")}>
							<CreditCard aria-hidden='true' size={16} />
							Card details
						</legend>

						<div className='grid gap-2'>
							<label
								htmlFor='donor-card-number'
								className='font-inter text-small text-text-secondary'>
								Card number
							</label>
							<Input
								id='donor-card-number'
								name='cardNumber'
								type='text'
								inputMode='numeric'
								autoComplete='cc-number'
								placeholder='1234 1234 1234 1234'
								maxLength={19}
								required
								className={fieldClassName}
							/>
						</div>

						<div className='grid grid-cols-2 gap-4'>
							<div className='grid gap-2'>
								<label
									htmlFor='donor-card-expiry'
									className='font-inter text-small text-text-secondary'>
									Expiry date
								</label>
								<Input
									id='donor-card-expiry'
									name='cardExpiry'
									type='text'
									inputMode='numeric'
									autoComplete='cc-exp'
									placeholder='MM/YY'
									maxLength={5}
									required
									className={fieldClassName}
								/>
							</div>

							<div className='grid gap-2'>
								<label
									htmlFor='donor-card-cvc'
									className='font-inter text-small text-text-secondary'>
									CVC
								</label>
								<Input
									id='donor-card-cvc'
									name='cardCvc'
									type='text'
									inputMode='numeric'
									autoComplete='cc-csc'
									placeholder='123'
									maxLength={4}
									required
									className={fieldClassName}
								/>
							</div>
						</div>
					</fieldset>
				</CardContent>

				<CardFooter className='flex-col items-stretch gap-4 border-t border-border bg-[#F8FAFC] px-6 pb-6'>
					<Button size='lg'>Donate Now</Button>
					{confirmation && (
						<p
							role='status'
							aria-live='polite'
							className='rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-center font-inter text-small text-text-primary'>
							{confirmation}
						</p>
					)}
				</CardFooter>
			</form>
		</Card>
	);
}
