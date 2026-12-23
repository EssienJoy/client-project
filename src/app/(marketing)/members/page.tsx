import { Suspense } from "react";
import type { Metadata } from "next";

import MembersDirectory from "@/features/marketing/components/members-directory";

export const metadata: Metadata = {
	title: "Members - Ambassadors Chaplain Corps",
	description:
		"Meet the dedicated members of the Ambassadors Chaplain Corps.",
	keywords: ["members", "ambassadors", "chaplain", "corps", "team", "community"],
};

export default function MembersPage() {
	return (
		<Suspense fallback={<div className='min-h-screen bg-white' />}>
			<MembersDirectory />
		</Suspense>
	);
}
