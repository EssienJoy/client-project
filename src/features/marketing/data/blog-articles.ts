export type BlogArticle = {
	slug: string;
	image: string;
	imageAlt: string;
	date: string;
	dateTime: string;
	title: string;
	text: string;
};

export const blogArticles: BlogArticle[] = [
	{
		slug: "building-stronger-communities-together",
		image: "/images/home/blog-1.jpg",
		imageAlt: "Community members gathered together",
		date: "December 11, 2026",
		dateTime: "2026-12-11",
		title: "Building stronger communities together",
		text: "Discover how community connection and practical support help individuals and families build a stronger future.",
	},
	{
		slug: "the-power-of-coming-together",
		image: "/images/home/blog-2.jpg",
		imageAlt: "Community members supporting one another",
		date: "November 20, 2026",
		dateTime: "2026-11-20",
		title: "The power of coming together",
		text: "Small acts of connection can make a lasting difference across a community.",
	},
	{
		slug: "creating-opportunities-through-service",
		image: "/images/home/blog-3.jpg",
		imageAlt: "Community gathering",
		date: "October 8, 2026",
		dateTime: "2026-10-08",
		title: "Creating opportunities through service",
		text: "Learn how service and collaboration open new opportunities for members.",
	},
	{
		slug: "supporting-every-step-forward",
		image: "/images/pages/blog-fallback.png",
		imageAlt: "People taking part in a community activity",
		date: "September 14, 2026",
		dateTime: "2026-09-14",
		title: "Supporting every step forward",
		text: "Practical support helps individuals build confidence and resilience.",
	},
	{
		slug: "growing-stronger-through-connection",
		image: "/images/blog1.jpg",
		imageAlt: "Community members working together",
		date: "August 2, 2026",
		dateTime: "2026-08-02",
		title: "Growing stronger through connection",
		text: "A look at the relationships that help communities thrive.",
	},
	{
		slug: "small-actions-lasting-impact",
		image: "/images/blog2.jpg",
		imageAlt: "A community volunteer helping others",
		date: "July 18, 2026",
		dateTime: "2026-07-18",
		title: "Small actions, lasting impact",
		text: "Meet the people turning compassion into meaningful, everyday change.",
	},
];

