export type Gender = "male" | "female";

export type RegisterFormData = {
	country: string;
	firstName: string;
	surname: string;
	gender: Gender | "";
	email: string;
	phoneCode: string;
	phone: string;
	password: string;
	confirmPassword: string;
};
