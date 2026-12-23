import type { Metadata } from "next";

import BlogBrowser from "@/features/marketing/components/blog/blog-browser";

export const metadata: Metadata = {
	title: "Blog - Ambassadors Chaplain Corps",
	description:
		"Read the latest articles, insights, and updates from the Ambassadors Chaplain Corps blog.",
	keywords: [
		"blog",
		"ambassadors",
		"chaplain",
		"corps",
		"articles",
		"insights",
		"updates",
	],
};

export default function BlogPage() {
	return <BlogBrowser />;
}
