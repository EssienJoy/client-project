"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import Link from "next/link";

import { Button } from "@/shared/components";
import { cn } from "@/shared/lib/utils";
import { COUNTRIES } from "../lib/countries";
import { wizardButtonClassName, wizardSelectClassName } from "../lib/styles";
import type { RegisterFormData } from "../lib/types";

type CountryStepProps = {
	data: RegisterFormData;
	setData: Dispatch<SetStateAction<RegisterFormData>>;
	nextStep: () => void;
};

export default function CountryStep({
	data,
	setData,
	nextStep,
}: CountryStepProps) {
	const [selectionError, setSelectionError] = useState("");

	const handleContinue = () => {
		if (!data.country) {
			setSelectionError("Please select your country of residence to continue.");
			return;
		}

		nextStep();
	};

	return (
		<div className='flex w-full max-w-[500px] flex-col gap-6'>
			<div className='flex w-full flex-col gap-3 rounded-xl border border-border p-6'>
				<span className='text-small leading-[30px] text-black'>Step 1</span>
				<span className='text-medium leading-[16px] font-bold text-black'>
					Country of Residence
				</span>
			</div>

			<div className='flex w-full flex-col gap-5 rounded-xl border border-border p-6'>
				<div className='flex flex-col gap-1'>
					<label
						htmlFor='country'
						className='text-medium leading-[28px] text-black'>
						Country
					</label>
					<select
						id='country'
						name='country'
						required
						aria-required='true'
						value={data.country}
						onChange={(event) => {
							setSelectionError("");
							setData((current) => ({
								...current,
								country: event.target.value,
							}));
						}}
						aria-invalid={Boolean(selectionError)}
						className={cn(
							wizardSelectClassName,
							"text-medium leading-[28px] text-black",
						)}>
						<option value=''>Select Country</option>
						{COUNTRIES.map((country) => (
							<option key={country} value={country}>
								{country}
							</option>
						))}
					</select>
				</div>

				{selectionError && (
					<p role='alert' className='text-sm text-red-600'>
						{selectionError}
					</p>
				)}

				<Button
					type='button'
					onClick={handleContinue}
					disabled={!data.country}
					className={wizardButtonClassName}>
					Continue
				</Button>
			</div>

			<p className='mt-4 text-center text-lg text-black'>
				Got an account?{" "}
				<Link
					href='/signin'
					className='font-bold text-black no-underline hover:underline'>
					Sign in
				</Link>
			</p>
		</div>
	);
}
