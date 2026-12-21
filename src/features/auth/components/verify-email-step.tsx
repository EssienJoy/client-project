"use client";

import {
	useRef,
	useState,
	type ClipboardEvent,
	type KeyboardEvent,
} from "react";

import { Button, StyledLink } from "@/shared/components";
import { cn } from "@/shared/lib/utils";
import {
	wizardButtonClassName,
	wizardFieldErrorClassName,
} from "../lib/styles";
import WizardBackButton from "./wizard-back-button";

const CODE_LENGTH = 6;

type VerifyEmailStepProps = {
	email: string;
	prevStep: () => void;
};

export default function VerifyEmailStep({
	email,
	prevStep,
}: VerifyEmailStepProps) {
	const [digits, setDigits] = useState<string[]>(
		Array(CODE_LENGTH).fill(""),
	);
	const [error, setError] = useState("");
	const [notice, setNotice] = useState("");
	const [isVerified, setIsVerified] = useState(false);
	const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

	const handleChange = (index: number, value: string) => {
		const digit = value.replace(/\D/g, "").slice(-1);

		setError("");
		setNotice("");
		setIsVerified(false);
		setDigits((current) => {
			const next = [...current];
			next[index] = digit;
			return next;
		});

		if (digit && index < CODE_LENGTH - 1) {
			inputRefs.current[index + 1]?.focus();
		}
	};

	const handleKeyDown = (
		index: number,
		event: KeyboardEvent<HTMLInputElement>,
	) => {
		if (event.key === "Backspace" && !digits[index] && index > 0) {
			inputRefs.current[index - 1]?.focus();
		}
	};

	const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
		const pasted = event.clipboardData
			.getData("text")
			.replace(/\D/g, "")
			.slice(0, CODE_LENGTH);

		if (!pasted) return;

		event.preventDefault();
		const nextDigits = Array<string>(CODE_LENGTH).fill("");
		pasted.split("").forEach((digit, index) => {
			nextDigits[index] = digit;
		});
		setDigits(nextDigits);
		setError("");
		setNotice("");
		setIsVerified(false);
		inputRefs.current[Math.min(pasted.length, CODE_LENGTH - 1)]?.focus();
	};

	const handleVerify = () => {
		if (digits.some((digit) => !digit)) {
			setError("Please enter the 6-digit verification code.");
			return;
		}

		setError("");
		setNotice("");
		setIsVerified(true);
	};

	const handleResend = () => {
		setDigits(Array(CODE_LENGTH).fill(""));
		setError("");
		setIsVerified(false);
		setNotice("A new code has been sent to your email.");
		inputRefs.current[0]?.focus();
	};

	return (
		<div className='flex w-full max-w-[500px] flex-col gap-6 rounded-xl border border-border px-8'>
			<WizardBackButton onClick={prevStep} />

			<p
				role='heading'
				aria-level={2}
				className='font-inter text-[24px] leading-[52px] font-medium text-black'>
				Check your email
			</p>

			<p className='font-inter text-medium leading-[24px] font-light text-black'>
				We just sent a code to <span className='font-semibold'>{email}</span>
				<br />
				Enter the six digits code in the small box below.
			</p>

			<div className='grid w-full max-w-[362px] grid-cols-6 gap-2.5'>
				{digits.map((digit, index) => (
					<input
						key={index}
						ref={(element) => {
							inputRefs.current[index] = element;
						}}
						type='text'
						inputMode='numeric'
						autoComplete={index === 0 ? "one-time-code" : "off"}
						maxLength={1}
						aria-label={`Verification code digit ${index + 1}`}
						value={digit}
						onChange={(event) => handleChange(index, event.target.value)}
						onKeyDown={(event) => handleKeyDown(index, event)}
						onPaste={handlePaste}
						className='h-[52px] w-full rounded-[15px] bg-white p-[10px] text-center text-medium text-black shadow-[0px_4px_15px_0px_#0000000D] outline-none transition-shadow focus-visible:ring-3 focus-visible:ring-primary/20'
					/>
				))}
			</div>

			<div className='flex items-center gap-1'>
				<span className='font-light leading-[26px] text-black'>
					Didn’t get a code?
				</span>
				<button
					type='button'
					onClick={handleResend}
					className='text-[16px] leading-[36px] font-semibold text-primary'>
					Resend
				</button>
			</div>

			{error && (
				<p role='alert' className={wizardFieldErrorClassName}>
					{error}
				</p>
			)}

			{notice && (
				<p role='status' className='text-sm text-text-secondary'>
					{notice}
				</p>
			)}

			{isVerified && (
				<p
					role='status'
					className='rounded-[10px] border border-success/30 bg-success/10 p-3 text-center text-sm text-text-primary'>
					Email verified. Your account is ready.
				</p>
			)}

			<Button
				type='button'
				onClick={handleVerify}
				className={wizardButtonClassName}>
				Verify
			</Button>

			{isVerified && (
				<StyledLink
					href='/marketing'
					variant='outline'
					className={cn(
						wizardButtonClassName,
						"justify-center border-border text-text-primary",
					)}>
					Continue to homepage
				</StyledLink>
			)}
		</div>
	);
}
