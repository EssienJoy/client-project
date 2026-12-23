"use client";

import {
	useEffect,
	useRef,
	useState,
	type FormEvent,
	type MouseEvent,
} from "react";
import { CheckCircle2, ChevronDown, X } from "lucide-react";

import type { EventData } from "../../data/events";
import NigeriaFlag from "../nigeria-flag";

type RsvpModalProps = {
	event: EventData;
	onClose: () => void;
	onRegistered: (eventId: string) => void;
};

type Step = "attendance" | "register" | "success";

const fieldClassName =
	"h-11 w-full rounded-[10px] border border-border bg-white px-3 font-sans text-[14px] text-text-primary outline-none transition-colors placeholder:text-text-secondary focus:border-primary focus:ring-2 focus:ring-primary/15";

const primaryButtonClassName =
	"inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary px-5 font-sans text-[16px] font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70";

export default function RsvpModal({
	event,
	onClose,
	onRegistered,
}: RsvpModalProps) {
	const [step, setStep] = useState<Step>("attendance");
	const closeButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		closeButtonRef.current?.focus();

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const onKeyDown = (keyboardEvent: KeyboardEvent) => {
			if (keyboardEvent.key === "Escape") onClose();
		};

		document.addEventListener("keydown", onKeyDown);

		return () => {
			document.body.style.overflow = previousOverflow;
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [onClose]);

	const handleBackdropClick = (mouseEvent: MouseEvent<HTMLDivElement>) => {
		if (mouseEvent.target === mouseEvent.currentTarget) onClose();
	};

	const handleRegister = (formEvent: FormEvent<HTMLFormElement>) => {
		formEvent.preventDefault();

		const form = formEvent.currentTarget;
		if (!form.reportValidity()) return;

		onRegistered(event.id);
		setStep("success");
	};

	const eventDate = new Date(`${event.date}T00:00:00`).toLocaleDateString(
		"en-US",
		{
			month: "long",
			day: "numeric",
			year: "numeric",
		},
	);

	return (
		<div
			role='dialog'
			aria-modal='true'
			aria-labelledby='rsvp-modal-title'
			onMouseDown={handleBackdropClick}
			className='fixed inset-0 z-[400] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-[2px]'>
			<div
				className={
					step === "register"
						? "relative my-auto w-full max-w-[460px] rounded-3xl bg-white p-5 shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:p-8"
						: "relative my-auto w-full max-w-[560px] rounded-3xl bg-white p-6 shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:p-10"
				}>
				<button
					ref={closeButtonRef}
					type='button'
					onClick={onClose}
					aria-label='Close dialog'
					className='absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-neutral hover:text-text-primary sm:right-6 sm:top-6'>
					<X aria-hidden='true' size={24} />
				</button>

				{step === "attendance" ? (
					<div className='pt-4'>
						<h2
							id='rsvp-modal-title'
							className='font-sans text-[24px] font-bold text-text-primary'>
							Confirm Your Attendance
						</h2>
						<p className='mt-2.5 font-sans text-[14px] leading-relaxed text-text-secondary'>
							Will you be attending{" "}
							<span className='font-semibold text-text-primary'>
								{event.title}
							</span>{" "}
							on {eventDate}?
						</p>

						<div className='mt-10 flex flex-col gap-5'>
							<button
								type='button'
								onClick={() => setStep("register")}
								className={primaryButtonClassName}>
								Going
							</button>
							<button
								type='button'
								onClick={onClose}
								className='inline-flex h-12 w-full items-center justify-center rounded-xl border-2 border-error bg-white px-5 font-sans text-[16px] font-semibold text-error transition-colors hover:bg-red-50'>
								Not Going
							</button>
						</div>
					</div>
				) : null}

				{step === "register" ? (
					<div>
						<h2
							id='rsvp-modal-title'
							className='pr-8 font-sans text-[22px] font-bold leading-snug text-text-primary sm:text-[24px]'>
							Input your details to register
						</h2>
						<p className='mt-2.5 font-sans text-[14px] leading-relaxed text-text-secondary'>
							Will you be attending {event.title}?
						</p>

						<form
							onSubmit={handleRegister}
							className='mt-7 flex flex-col gap-3.5'>
							<div className='grid grid-cols-1 gap-3.5 sm:grid-cols-2'>
								<label className='sr-only' htmlFor='rsvp-first-name'>
									First Name
								</label>
								<input
									id='rsvp-first-name'
									name='firstName'
									type='text'
									placeholder='First Name'
									autoComplete='given-name'
									required
									className={fieldClassName}
								/>

								<label className='sr-only' htmlFor='rsvp-surname'>
									Surname
								</label>
								<input
									id='rsvp-surname'
									name='surname'
									type='text'
									placeholder='Surname'
									autoComplete='family-name'
									required
									className={fieldClassName}
								/>
							</div>

							<div className='relative'>
								<label className='sr-only' htmlFor='rsvp-gender'>
									Gender
								</label>
								<select
									id='rsvp-gender'
									name='gender'
									defaultValue=''
									required
									className={`${fieldClassName} cursor-pointer appearance-none pr-10`}>
									<option value='' disabled>
										Gender
									</option>
									<option value='male'>Male</option>
									<option value='female'>Female</option>
								</select>
								<ChevronDown
									aria-hidden='true'
									size={18}
									className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary'
								/>
							</div>

							<label className='sr-only' htmlFor='rsvp-email'>
								Email Address
							</label>
							<input
								id='rsvp-email'
								name='email'
								type='email'
								placeholder='Email Address'
								autoComplete='email'
								required
								className={fieldClassName}
							/>

							<label className='sr-only' htmlFor='rsvp-home-address'>
								Home Address
							</label>
							<input
								id='rsvp-home-address'
								name='homeAddress'
								type='text'
								placeholder='Home Address'
								autoComplete='street-address'
								required
								className={fieldClassName}
							/>

							<div className='flex h-11 items-center rounded-[10px] border border-border bg-white pl-1.5 pr-3 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15'>
								<div className='flex h-8 shrink-0 items-center gap-2 rounded-lg bg-neutral px-2.5 font-sans text-[13px] text-text-primary'>
									<NigeriaFlag className='h-3.5 w-5 rounded-[2px]' />
									<span>+234</span>
								</div>
								<label className='sr-only' htmlFor='rsvp-phone'>
									Phone Number
								</label>
								<input
									id='rsvp-phone'
									name='phone'
									type='tel'
									placeholder='Phone Number'
									autoComplete='tel-national'
									required
									className='h-full min-w-0 flex-1 bg-transparent px-3 font-sans text-[14px] text-text-primary outline-none placeholder:text-text-secondary'
								/>
							</div>

							<button
								type='submit'
								className={`${primaryButtonClassName} mt-2.5`}>
								Continue
							</button>
						</form>
					</div>
				) : null}

				{step === "success" ? (
					<div className='flex flex-col items-center py-4 text-center'>
						<span className='flex size-16 items-center justify-center rounded-full bg-success/15 text-success'>
							<CheckCircle2 aria-hidden='true' size={34} />
						</span>
						<h2
							id='rsvp-modal-title'
							className='mt-5 font-sans text-[24px] font-bold text-text-primary'>
							You&apos;re all set!
						</h2>
						<p className='mt-3 max-w-sm font-sans text-[15px] leading-relaxed text-text-secondary'>
							Your attendance for{" "}
							<span className='font-semibold text-text-primary'>
								{event.title}
							</span>{" "}
							has been confirmed. We look forward to seeing you there.
						</p>
						<button
							type='button'
							onClick={onClose}
							className={`${primaryButtonClassName} mt-8 max-w-[240px]`}>
							Done
						</button>
					</div>
				) : null}
			</div>
		</div>
	);
}
