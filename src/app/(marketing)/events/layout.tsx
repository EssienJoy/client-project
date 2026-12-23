import type { ReactNode } from "react";

import EventsLayoutShell from "@/features/marketing/components/events/events-layout-shell";

export default function EventsLayout({ children }: { children: ReactNode }) {
	return <EventsLayoutShell>{children}</EventsLayoutShell>;
}
