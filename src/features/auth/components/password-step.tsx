"use client";

import { useState, type Dispatch, type SetStateAction } from "react";

import { Button, Input } from "@/shared/components";
import { cn } from "@/shared/lib/utils";
import {
	wizardButtonClassName,
	wizardFieldErrorClassName,
} from "../lib/styles";
import type { RegisterFormData } from "../lib/types";
import WizardBackButton from "./wizard-back-button";

type PasswordStepProps = {
	data: RegisterFormData;
	setData: Dispatch<SetStateAction<RegisterFormData>>;
	prevStep: () => void;
	onRegister: () => Promise<void>;
	isSubmitting: boolean;
};

export default function PasswordStep({
	data,
	setData,
	prevStep,
	onRegister,
	isSubmitting,
}: PasswordStepProps) {
	const [error, setError] = useState("");
	const [agreedUpdates, setAgreedUpdates] = useState(false);
	const [acceptedTerms, setAcceptedTerms] = useState(false);

	const handleContinue = async () => {
		setError("");

		if (!data.password || !data.confirmPassword) {
			setError("Both password fields are required.");
			return;
		}

		if (data.password.length < 6) {
			setError("Password must be at least 6 characters long.");
			return;
		}

		if (data.password !== data.confirmPassword) {
			setError(
				"Passwords do not match. Please ensure both passwords are the same.",
			);
			return;
		}

		if (!agreedUpdates || !acceptedTerms) {
			setError("Please accept both agreements to continue.");
			return;
		}

		try {
			await onRegister();
		} catch (submitError) {
			setError(
				submitError instanceof Error
					? submitError.message
					: "An unexpected error occurred. Please try again.",
			);
		}
	};

	return (
		<form
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				void handleContinue();
			}}
			className='flex w-full max-w-[500px] flex-col gap-4 rounded-xl border border-border px-6 py-2'>
			<WizardBackButton onClick={prevStep} />
			<h3 className='text-black'>Create Password</h3>

			<Input
				id='password'
				name='password'
				type='password'
				placeholder='Password (min 6 characters)'
				autoComplete='new-password'
				aria-label='Password (min 6 characters)'
				value={data.password}
				onChange={(event) => {
					if (error) setError("");
					setData((current) => ({
						...current,
						password: event.target.value,
					}));
				}}
			/>

			<Input
				id='confirmPassword'
				name='confirmPassword'
				type='password'
				placeholder='Confirm Password'
				autoComplete='new-password'
				aria-label='Confirm Password'
				value={data.confirmPassword}
				onChange={(event) => {
					if (error) setError("");
					setData((current) => ({
						...current,
						confirmPassword: event.target.value,
					}));
				}}
			/>

			<div className='flex flex-col gap-2'>
				<label className='flex cursor-pointer items-start gap-2'>
					<input
						type='checkbox'
						name='updatesOptIn'
						checked={agreedUpdates}
						onChange={(event) => {
							setAgreedUpdates(event.target.checked);
							if (error) setError("");
						}}
						className='mt-1 size-4 shrink-0 cursor-pointer accent-info'
					/>
					<span className='font-inter text-medium leading-[26px] text-black'>
						I agree to receive product updates, announcements, and exclusive
						offers via email
					</span>
				</label>

				<label className='flex cursor-pointer items-start gap-2'>
					<input
						type='checkbox'
						name='acceptedTerms'
						checked={acceptedTerms}
						onChange={(event) => {
							setAcceptedTerms(event.target.checked);
							if (error) setError("");
						}}
						className='mt-1 size-4 shrink-0 cursor-pointer accent-info'
					/>
					<span className='font-inter text-medium leading-none font-light text-black'>
						I accept the{" "}
						<span className='underline underline-offset-2'>Terms of Use</span>{" "}
						and{" "}
						<span className='underline underline-offset-2'>Privacy Policy</span>
						.
					</span>
				</label>
			</div>

			{error && (
				<p
					role='alert'
					className={cn(wizardFieldErrorClassName, "whitespace-pre-line")}>
					{error}
				</p>
			)}

			<Button
				type='submit'
				disabled={isSubmitting || !agreedUpdates || !acceptedTerms}
				className={wizardButtonClassName}>
				{isSubmitting ? "Submitting..." : "Continue"}
			</Button>
		</form>
	);
}
