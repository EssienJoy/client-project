"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";

import NigeriaFlag from "./nigeria-flag";

type Step = "details" | "confirm" | "success";

type DonationFormState = {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	amount: string;
	paymentMethod: string;
};

const DONATION_ACCOUNT = {
	accountName: "AMBCHAMCORPS DONATION",
	bankName: "OLUTU PURE BANK NIGERIA",
	accountNumber: "0233888344",
};

const initialFormState: DonationFormState = {
	firstName: "",
	lastName: "",
	email: "",
	phone: "",
	amount: "",
	paymentMethod: "",
};

const inputClassName =
	"h-[52px] w-full rounded-[10px] border border-border bg-white px-4 font-sans text-[15px] text-text-primary outline-none transition-colors placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/15 lg:h-[72px] lg:text-[16px]";

const selectClassName = `${inputClassName} cursor-pointer appearance-none pr-10`;

const buttonClassName =
	"inline-flex h-[52px] w-full items-center justify-center rounded-[10px] bg-primary px-5 font-sans text-[16px] font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70";

export default function DonationForm() {
	const [step, setStep] = useState<Step>("details");
	const [form, setForm] = useState<DonationFormState>(initialFormState);
	const [proofFile, setProofFile] = useState<File | null>(null);
	const [error, setError] = useState<string | null>(null);

	const numericAmount = Number(form.amount);
	const formattedAmount =
		Number.isFinite(numericAmount) && numericAmount > 0
			? numericAmount.toLocaleString("en-US", {
					minimumFractionDigits: 2,
					maximumFractionDigits: 2,
				})
			: "0.00";

	const updateField = (
		field: keyof DonationFormState,
		value: DonationFormState[keyof DonationFormState],
	) => {
		setForm((current) => ({ ...current, [field]: value }));
		setError(null);
	};

	const handleDetailsSubmit = (formEvent: FormEvent<HTMLFormElement>) => {
		formEvent.preventDefault();
		setError(null);
		setStep("confirm");
	};

	const handleConfirmPayment = () => {
		if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
			setError("Please enter a valid donation amount.");
			return;
		}

		if (!form.paymentMethod.trim()) {
			setError("Please select a payment method.");
			return;
		}

		if (!proofFile) {
			setError("Please upload your payment proof image.");
			return;
		}

		setError(null);
		setStep("success");
	};

	const resetForm = () => {
		setForm(initialFormState);
		setProofFile(null);
		setError(null);
		setStep("details");
	};

	return (
		<div className='rounded-[14px] border border-border/70 bg-white p-5 shadow-[0_4px_18px_rgba(0,0,0,0.06)] sm:p-6'>
			{step === "details" ? (
				<form onSubmit={handleDetailsSubmit}>
					<p className='mb-4 font-sans text-[14px] text-text-secondary'>
						Personal Info
					</p>

					<div className='flex flex-col gap-3.5'>
						<div className='grid grid-cols-1 gap-3.5 sm:grid-cols-2'>
							<div>
								<label className='sr-only' htmlFor='giving-first-name'>
									First name
								</label>
								<input
									id='giving-first-name'
									name='firstName'
									type='text'
									autoComplete='given-name'
									placeholder='First name'
									value={form.firstName}
									onChange={(changeEvent) =>
										updateField("firstName", changeEvent.target.value)
									}
									className={inputClassName}
								/>
							</div>

							<div>
								<label className='sr-only' htmlFor='giving-last-name'>
									Last name
								</label>
								<input
									id='giving-last-name'
									name='lastName'
									type='text'
									autoComplete='family-name'
									placeholder='Last name'
									value={form.lastName}
									onChange={(changeEvent) =>
										updateField("lastName", changeEvent.target.value)
									}
									className={inputClassName}
								/>
							</div>
						</div>

						<div>
							<label className='sr-only' htmlFor='giving-email'>
								Email address
							</label>
							<input
								id='giving-email'
								name='email'
								type='email'
								autoComplete='email'
								placeholder='Email address'
								value={form.email}
								onChange={(changeEvent) =>
									updateField("email", changeEvent.target.value)
								}
								className={inputClassName}
							/>
						</div>

						<div className='flex h-[52px] items-center rounded-[10px] border border-border bg-white pl-4 pr-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 lg:h-[72px]'>
							<div className='mr-3 flex shrink-0 items-center gap-2 border-r border-border pr-3 font-sans text-[15px] text-text-primary lg:mr-4 lg:pr-4 lg:text-[16px]'>
								<NigeriaFlag className='h-4 w-6 rounded-[2px]' />
								<span>+234</span>
							</div>
							<label className='sr-only' htmlFor='giving-phone'>
								Phone Number
							</label>
							<input
								id='giving-phone'
								name='phone'
								type='tel'
								autoComplete='tel-national'
								placeholder='Phone Number'
								value={form.phone}
								onChange={(changeEvent) =>
									updateField("phone", changeEvent.target.value)
								}
								className='h-full min-w-0 flex-1 bg-transparent font-sans text-[15px] text-text-primary outline-none placeholder:text-text-secondary lg:text-[16px]'
							/>
						</div>

						<div>
							<label className='sr-only' htmlFor='giving-amount'>
								Donation Amount
							</label>
							<input
								id='giving-amount'
								name='amount'
								type='number'
								inputMode='decimal'
								min={0}
								step='0.01'
								placeholder='Donation Amount'
								value={form.amount}
								onChange={(changeEvent) =>
									updateField("amount", changeEvent.target.value)
								}
								className={inputClassName}
							/>
						</div>

						<div className='relative'>
							<label className='sr-only' htmlFor='giving-account'>
								Donation Account
							</label>
							<select
								id='giving-account'
								name='account'
								value='donation'
								disabled
								className='h-[52px] w-full cursor-not-allowed appearance-none rounded-[10px] border border-border bg-neutral px-4 pr-10 font-sans text-[15px] text-text-secondary outline-none lg:h-[72px] lg:text-[16px]'>
								<option value='donation'>Donation Account</option>
							</select>
							<ChevronDown
								aria-hidden='true'
								size={20}
								className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary'
							/>
						</div>

						<div className='relative'>
							<label className='sr-only' htmlFor='giving-payment-method'>
								Select Payment Method
							</label>
							<select
								id='giving-payment-method'
								name='paymentMethod'
								value={form.paymentMethod}
								onChange={(changeEvent) =>
									updateField("paymentMethod", changeEvent.target.value)
								}
								className={selectClassName}>
								<option value=''>Select Payment Method</option>
								<option value='Bank Transfer'>Bank Transfer</option>
								<option value='Cash'>Cash</option>
								<option value='POS'>POS</option>
							</select>
							<ChevronDown
								aria-hidden='true'
								size={20}
								className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary'
							/>
						</div>
					</div>

					<button type='submit' className={`${buttonClassName} mt-5`}>
						Donate Now
					</button>
				</form>
			) : null}

			{step === "confirm" ? (
				<div className='flex flex-col gap-3.5'>
					<p className='font-sans text-[14px] text-text-secondary'>
						Payment Confirmation
					</p>
					<h3 className='font-sans text-[20px] font-semibold leading-snug text-text-primary'>
						Make your donation to the account below
					</h3>

					<div className='flex flex-col gap-2 rounded-xl border border-border bg-neutral p-4 font-sans text-[14px] leading-relaxed text-text-primary'>
						<p>
							<strong>Account Name:</strong> {DONATION_ACCOUNT.accountName}
						</p>
						<p>
							<strong>Bank:</strong> {DONATION_ACCOUNT.bankName}
						</p>
						<p>
							<strong>Account Number:</strong> {DONATION_ACCOUNT.accountNumber}
						</p>
						<p>
							<strong>Amount:</strong> ₦{formattedAmount}
						</p>
					</div>

					<div className='relative'>
						<label className='sr-only' htmlFor='confirm-payment-method'>
							Payment Method
						</label>
						<select
							id='confirm-payment-method'
							name='confirmPaymentMethod'
							value={form.paymentMethod}
							onChange={(changeEvent) =>
								updateField("paymentMethod", changeEvent.target.value)
							}
							className={selectClassName}>
							<option value=''>Select Payment Method</option>
							<option value='Bank Transfer'>Bank Transfer</option>
							<option value='Cash'>Cash</option>
							<option value='POS'>POS</option>
						</select>
						<ChevronDown
							aria-hidden='true'
							size={20}
							className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary'
						/>
					</div>

					<div className='flex flex-col gap-2'>
						<label
							htmlFor='payment-proof'
							className='font-sans text-[14px] font-semibold text-text-primary'>
							Upload payment proof image
						</label>
						<input
							id='payment-proof'
							name='paymentProof'
							type='file'
							accept='image/*'
							onChange={(changeEvent) => {
								setProofFile(changeEvent.target.files?.[0] ?? null);
								setError(null);
							}}
							className='block w-full cursor-pointer rounded-[10px] border border-dashed border-text-secondary/50 bg-white p-3 font-sans text-small text-text-secondary file:mr-3 file:rounded-lg file:border-0 file:bg-primary/10 file:px-3 file:py-2 file:font-sans file:text-small file:font-semibold file:text-primary hover:border-primary/60'
						/>
						{proofFile ? (
							<p className='truncate font-sans text-small text-primary'>
								Selected file: {proofFile.name}
							</p>
						) : null}
					</div>

					{error ? (
						<p
							role='alert'
							className='rounded-[10px] border border-error/30 bg-error/5 px-3 py-2 font-sans text-small text-error'>
							{error}
						</p>
					) : null}

					<div className='mt-2 flex flex-col gap-3 sm:flex-row sm:gap-3'>
						<button
							type='button'
							onClick={() => {
								setError(null);
								setStep("details");
							}}
							className='inline-flex h-[52px] flex-1 items-center justify-center rounded-[10px] bg-[#d1d5db] px-5 font-sans text-[16px] font-semibold text-text-primary transition-colors hover:bg-[#c4c9d1]'>
							Back
						</button>
						<button
							type='button'
							onClick={handleConfirmPayment}
							className='inline-flex h-[52px] flex-1 items-center justify-center rounded-[10px] bg-primary px-5 font-sans text-[16px] font-semibold text-white transition-colors hover:bg-primary/90'>
							Confirm Payment
						</button>
					</div>
				</div>
			) : null}

			{step === "success" ? (
				<div className='flex flex-col items-center gap-3 py-2 text-center'>
					<span className='flex size-16 items-center justify-center rounded-full bg-success/15 text-success'>
						<CheckCircle2 aria-hidden='true' size={34} />
					</span>
					<h3 className='mt-2 font-sans text-[22px] font-semibold text-text-primary'>
						Payment submitted successfully!
					</h3>
					<p className='font-sans text-[15px] leading-relaxed text-text-secondary'>
						Thank you for supporting the mission of the Ambassadors Chaplain
						Corps. Your donation of{" "}
						<span className='font-semibold text-text-primary'>
							₦{formattedAmount}
						</span>{" "}
						via {form.paymentMethod || "your selected method"} has been recorded.
					</p>
					<button
						type='button'
						onClick={resetForm}
						className={`${buttonClassName} mt-4`}>
						Make another donation
					</button>
				</div>
			) : null}
		</div>
	);
}
