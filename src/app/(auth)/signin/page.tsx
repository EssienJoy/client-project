"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
	Button,
	Card,
	CardContent,
	CardHeader,
	Container,
	Input,
	Label,
} from "@/shared/components";

export default function SignInPage() {
	const [notice, setNotice] = useState("");

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setNotice(
			"Authentication is not configured yet. Your details have not been sent.",
		);
	}

	return (
		<main className='flex min-h-dvh items-center justify-center px-4 py-10'>
			<section className='w-full'>
				<Container
					className='bg-white rounded-xl shadow-sm p-4 flex
				flex-col gap-4 max-w-md'>
					<Card>
						<CardHeader className='mb-8 space-y-2'>
							<h1
								className='text-3xl
							text-center font-bold tracking-tight text-text-primary'>
								Welcome Back
							</h1>
							<p className='text-sm leading-6 text-text-primary'>
								Sign in to continue to your account
							</p>
						</CardHeader>
						<CardContent className='space-y-6'>
							<form className='space-y-5' onSubmit={handleSubmit}>
								<div className='space-y-2'>
									<Label
										htmlFor='identity'
										className='font-medium text-text-primary'>
										Email or Membership ID
									</Label>
									<Input
										id='identity'
										name='identity'
										type='text'
										autoComplete='username'
										placeholder='Email or Membership ID'
										required
										className='h-11 rounded-lg px-3 placeholder:text-text-primary'
									/>
								</div>
								<div className='space-y-2'>
									<Label
										htmlFor='password'
										className='font-medium text-text-primary'>
										Password
									</Label>
									<Input
										id='password'
										name='password'
										type='password'
										autoComplete='current-password'
										placeholder='Password'
										required
										className='h-11 rounded-lg px-3 placeholder:text-text-primary'
									/>
								</div>
								<Button
									type='submit'
									variant='default'
									size='lg'
									className='w-full text-white'>
									Login
								</Button>
								{notice && (
									<p
										role='status'
										className='text-sm leading-5 text-text-secondary'>
										{notice}
									</p>
								)}
							</form>
							<p className='text-center text-sm text-text-secondary'>
								Don&apos;t have an account?{" "}
								<Link
									href='/signup'
									className='font-semibold text-primary hover:underline'>
									Register
								</Link>
							</p>
						</CardContent>
					</Card>
				</Container>
			</section>
		</main>
	);
}
