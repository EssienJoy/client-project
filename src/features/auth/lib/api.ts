import type { RegisterFormData } from "./types";

export const API_BASE_URL = (
	process.env.NEXT_PUBLIC_API_URL ?? "https://ambchaplaincorps.org/api"
).replace(/\/+$/, "");

export type RegisterResponse = {
	token?: string;
	user?: Record<string, unknown>;
	NewMemberNotPaid?: boolean;
	[key: string]: unknown;
};

type RegisterErrorResponse = {
	message?: string;
	errors?: Record<string, string[]>;
};

export async function registerMember(
	data: RegisterFormData,
): Promise<RegisterResponse> {
	const fullName = `${data.firstName} ${data.surname}`.trim();

	const payload = {
		first_name: data.firstName,
		last_name: data.surname,
		name: fullName,
		full_name: fullName,
		email: data.email,
		password: data.password,
		password_confirmation: data.confirmPassword,
		gender: data.gender.toLowerCase(),
		phone: `${data.phoneCode}${data.phone.replace(/\D/g, "")}`,
		country: data.country,
	};

	const response = await fetch(`${API_BASE_URL}/auth/register`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
		},
		body: JSON.stringify(payload),
	});

	const result = (await response.json().catch(() => null)) as
		| (RegisterResponse & RegisterErrorResponse)
		| null;

	if (!response.ok) {
		const details = result?.errors
			? Object.values(result.errors).flat().join("\n")
			: result?.message || "Registration failed";

		throw new Error(`Registration Error (${response.status}):\n\n${details}`);
	}

	return result ?? {};
}
