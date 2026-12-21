"use client";

import { useState, type Dispatch, type SetStateAction } from "react";

import { Button, Input } from "@/shared/components";
import { cn } from "@/shared/lib/utils";
import {
	wizardButtonClassName,
	wizardFieldErrorClassName,
	wizardSelectClassName,
} from "../lib/styles";
import { PHONE_CODES } from "../lib/phone-codes";
import type { Gender, RegisterFormData } from "../lib/types";
import WizardBackButton from "./wizard-back-button";

type AccountField = "firstName" | "surname" | "gender" | "email" | "phone";
type AccountErrors = Partial<Record<AccountField, string>>;

type AccountStepProps = {
	data: RegisterFormData;
	setData: Dispatch<SetStateAction<RegisterFormData>>;
	nextStep: () => void;
	prevStep: () => void;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AccountStep({
	data,
	setData,
	nextStep,
	prevStep,
}: AccountStepProps) {
	const [errors, setErrors] = useState<AccountErrors>({});

	const clearError = (field: AccountField) => {
		setErrors((current) => {
			if (!current[field]) return current;
			const next = { ...current };
			delete next[field];
			return next;
		});
	};

	const updateField = (
		values: Partial<RegisterFormData>,
		errorField?: AccountField,
	) => {
		setData((current) => ({ ...current, ...values }));
		if (errorField) clearError(errorField);
	};

	const handleContinue = () => {
		const nextErrors: AccountErrors = {};

		if (!data.firstName.trim()) {
			nextErrors.firstName = "First name is required";
		}
		if (!data.surname.trim()) {
			nextErrors.surname = "Surname is required";
		}
		if (!data.gender) {
			nextErrors.gender = "Gender is required";
		}
		if (!data.email.trim()) {
			nextErrors.email = "Email is required";
		} else if (!emailPattern.test(data.email)) {
			nextErrors.email = "Please enter a valid email address";
		}
		if (!data.phone.trim()) {
			nextErrors.phone = "Phone number is required";
		} else if (data.phone.replace(/\D/g, "").length < 10) {
			nextErrors.phone = "Phone number must be at least 10 digits";
		}

		if (Object.keys(nextErrors).length > 0) {
			setErrors(nextErrors);
			return;
		}

		setErrors({});
		nextStep();
	};

	return (
		<form
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				handleContinue();
			}}
			className='flex w-full max-w-[500px] flex-col gap-4'>
			<WizardBackButton onClick={prevStep} />
			<h3 className='text-2xl font-semibold text-black'>Set Up Account</h3>

			<div className='flex flex-col gap-1'>
				<Input
					id='firstName'
					name='firstName'
					placeholder='First Name'
					autoComplete='given-name'
					aria-label='First Name'
					aria-invalid={Boolean(errors.firstName)}
					value={data.firstName}
					onChange={(event) =>
						updateField({ firstName: event.target.value }, "firstName")
					}
					className={cn(errors.firstName && "border-red-500")}
				/>
				{errors.firstName && (
					<p role='alert' className={wizardFieldErrorClassName}>
						{errors.firstName}
					</p>
				)}
			</div>

			<div className='flex flex-col gap-1'>
				<Input
					id='surname'
					name='surname'
					placeholder='Surname'
					autoComplete='family-name'
					aria-label='Surname'
					aria-invalid={Boolean(errors.surname)}
					value={data.surname}
					onChange={(event) =>
						updateField({ surname: event.target.value }, "surname")
					}
					className={cn(errors.surname && "border-red-500")}
				/>
				{errors.surname && (
					<p role='alert' className={wizardFieldErrorClassName}>
						{errors.surname}
					</p>
				)}
			</div>

			<div className='flex flex-col gap-1'>
				<select
					id='gender'
					name='gender'
					aria-label='Gender'
					aria-invalid={Boolean(errors.gender)}
					value={data.gender}
					onChange={(event) =>
						updateField(
							{ gender: event.target.value as Gender | "" },
							"gender",
						)
					}
					className={cn(wizardSelectClassName, errors.gender && "border-red-500")}>
					<option value=''>Select Gender</option>
					<option value='male'>Male</option>
					<option value='female'>Female</option>
				</select>
				{errors.gender && (
					<p role='alert' className={wizardFieldErrorClassName}>
						{errors.gender}
					</p>
				)}
			</div>

			<div className='flex flex-col gap-1'>
				<Input
					id='email'
					name='email'
					type='email'
					placeholder='Email'
					autoComplete='email'
					aria-label='Email'
					aria-invalid={Boolean(errors.email)}
					value={data.email}
					onChange={(event) =>
						updateField({ email: event.target.value }, "email")
					}
					className={cn(errors.email && "border-red-500")}
				/>
				{errors.email && (
					<p role='alert' className={wizardFieldErrorClassName}>
						{errors.email}
					</p>
				)}
			</div>

			<div className='flex flex-col gap-1'>
				<div className='flex gap-2'>
					<select
						id='phoneCode'
						name='phoneCode'
						aria-label='Phone country code'
						value={data.phoneCode}
						onChange={(event) =>
							updateField({ phoneCode: event.target.value })
						}
						className={cn(
							wizardSelectClassName,
							"w-[118px] shrink-0 text-medium leading-[28px] text-black",
						)}>
						{PHONE_CODES.map(({ iso, code }) => (
							<option key={iso} value={code}>
								{`${iso} ${code}`}
							</option>
						))}
					</select>
					<Input
						id='phone'
						name='phone'
						type='tel'
						placeholder='Phone'
						autoComplete='tel'
						aria-label='Phone'
						aria-invalid={Boolean(errors.phone)}
						value={data.phone}
						onChange={(event) =>
							updateField({ phone: event.target.value }, "phone")
						}
						className={cn("flex-1", errors.phone && "border-red-500")}
					/>
				</div>
				{errors.phone && (
					<p role='alert' className={wizardFieldErrorClassName}>
						{errors.phone}
					</p>
				)}
			</div>

			<Button type='submit' className={wizardButtonClassName}>
				Continue
			</Button>
		</form>
	);
}
