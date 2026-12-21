"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Logo from "@/shared/components/logo";
import { registerMember } from "../lib/api";
import { saveSession } from "../lib/session";
import type { RegisterFormData } from "../lib/types";
import AccountStep from "./account-step";
import CountryStep from "./country-step";
import PasswordStep from "./password-step";
import VerifyEmailStep from "./verify-email-step";
import WizardProgress from "./wizard-progress";
import { Container } from "@/shared/components";

const INITIAL_DATA: RegisterFormData = {
	country: "",
	firstName: "",
	surname: "",
	gender: "",
	email: "",
	phoneCode: "+234",
	phone: "",
	password: "",
	confirmPassword: "",
};

const languages = ["English (US)", "French", "Arabic"];

export default function RegisterForm() {
	const [step, setStep] = useState(1);
	const [data, setData] = useState<RegisterFormData>(INITIAL_DATA);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [registeredEmail, setRegisteredEmail] = useState("");

	const nextStep = () => setStep((current) => Math.min(current + 1, 4));
	const prevStep = () => setStep((current) => Math.max(current - 1, 1));

	const handleRegister = async () => {
		setIsSubmitting(true);

		try {
			const result = await registerMember(data);

			const user = result.user
				? {
						...result.user,
						NewMemberNotPaid: Boolean(result.NewMemberNotPaid),
					}
				: result.NewMemberNotPaid !== undefined
					? { NewMemberNotPaid: Boolean(result.NewMemberNotPaid) }
					: undefined;

			saveSession(result.token, user);
			setRegisteredEmail(data.email);
			setStep(4);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<main className='bg-neutral'>
			<Container className='flex min-h-dvh p-8 '>
				<aside className='hidden w-[40%] shrink-0 h-full md:block'>
					<div
						className='sticky top-8 h-[calc(100vh-4rem)] w-full 
					overflow-hidden rounded-xl'>
						<Image
							src='/images/register-hero.jpg'
							alt='Smiling community member reaching out a hand'
							fill
							className='object-cover'
						/>
					</div>
				</aside>

				<section className='flex w-full flex-col items-center justify-center px-6 py-10 md:w-3/5 md:p-10'>
					<div
						className='mb-10 flex h-10 
					w-full max-w-[500px] items-
					 justify-between md:justify-end'>
						<Link
							href='/marketing'
							aria-label='Platform home'
							className='md:hidden'>
							<Logo className='text-primary' />
						</Link>
						<select
							aria-label='Language'
							defaultValue='English (US)'
							className='h-9 
							border-border border gap-2.5 
							rounded-xl bg-transparent
							text-medium leading-none font-inter
							 text-base text-black outline-none'>
							{languages.map((language) => (
								<option key={language} value={language}>
									{language}
								</option>
							))}
						</select>
					</div>

					<WizardProgress currentStep={step} />

					{step === 1 && (
						<CountryStep data={data} setData={setData} nextStep={nextStep} />
					)}

					{step === 2 && (
						<AccountStep
							data={data}
							setData={setData}
							nextStep={nextStep}
							prevStep={prevStep}
						/>
					)}

					{step === 3 && (
						<PasswordStep
							data={data}
							setData={setData}
							prevStep={prevStep}
							onRegister={handleRegister}
							isSubmitting={isSubmitting}
						/>
					)}

					{step === 4 && (
						<VerifyEmailStep email={registeredEmail} prevStep={prevStep} />
					)}
				</section>
			</Container>
		</main>
	);
}
