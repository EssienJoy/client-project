import RegisterForm from "@/features/auth/components/register-form";
import { registerMetadata } from "@/features/auth/lib/metadata";

export const metadata = registerMetadata;

export default function RegisterPage() {
	return <RegisterForm />;
}
