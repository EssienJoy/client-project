"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button, Input, Label } from "@/shared/components";

type AuthMode = "signin" | "signup";

const authCopy = {
	signin: {
		title: "Welcome back",
		description: "Sign in to continue to your account.",
		submitLabel: "Sign in",
		switchPrompt: "Don't have an account?",
		switchLabel: "Create one",
		switchHref: "/signup",
	},
	signup: {
		title: "Create your account",
		description: "Join the Ambassadors Chaplain Corps community.",
		submitLabel: "Create account",
		switchPrompt: "Already have an account?",
		switchLabel: "Sign in",
		switchHref: "/signin",
	},
} satisfies Record<
	AuthMode,
	{
		title: string;
		description: string;
		submitLabel: string;
		switchPrompt: string;
		switchLabel: string;
		switchHref: string;
	}
>;

export default function AuthForm({ mode }: { mode: AuthMode }) {
	const [notice, setNotice] = useState("");
	const copy = authCopy[mode];

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setNotice(
			"Authentication is not configured yet. Your details have not been sent.",
		);
	}

	return (
		<section className='w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-9'>
			<div className='mb-8 space-y-2'>
				<p className='text-sm font-semibold text-primary'>Member account</p>
				<h1 className='text-3xl font-bold tracking-tight text-text-primary'>
					{copy.title}
				</h1>
				<p className='text-sm leading-6 text-text-secondary'>
					{copy.description}
				</p>
			</div>

			<form className='space-y-5' onSubmit={handleSubmit}>
				{mode === "signup" && (
					<div className='space-y-2'>
						<Label
							htmlFor='name'
							className='text-sm font-medium text-text-primary'>
							Full name
						</Label>
						<Input
							id='name'
							name='name'
							type='text'
							autoComplete='name'
							placeholder='Your full name'
							required
							className='h-11 rounded-lg px-3'
						/>
					</div>
				)}

				<div className='space-y-2 text-center'>
					<Label
						htmlFor='email'
						className='text-sm font-medium text-text-primary'>
						Email address
					</Label>
					<Input
						id='email'
						name='email'
						type='email'
						autoComplete='email'
						placeholder='you@example.com'
						required
						className='h-11 rounded-lg px-3'
					/>
				</div>

				<div className='space-y-2'>
					<Label
						htmlFor='password'
						className='text-sm font-medium text-text-primary'>
						Password
					</Label>
					<Input
						id='password'
						name='password'
						type='password'
						autoComplete={
							mode === "signin" ? "current-password" : "new-password"
						}
						placeholder='Enter your password'
						required
						minLength={mode === "signup" ? 8 : undefined}
						className='h-11 rounded-lg px-3'
					/>
				</div>

				<Button
					type='submit'
					className='h-11 w-full rounded-lg font-semibold'>
					{copy.submitLabel}
				</Button>
				{notice && (
					<p role='status' className='text-sm leading-5 text-text-secondary'>
						{notice}
					</p>
				)}
			</form>

			<p className='mt-6 text-center text-sm text-text-secondary'>
				{copy.switchPrompt}{" "}
				<Link
					href={copy.switchHref}
					className='font-semibold text-primary hover:underline'>
					{copy.switchLabel}
				</Link>
			</p>
		</section>
	);
}
