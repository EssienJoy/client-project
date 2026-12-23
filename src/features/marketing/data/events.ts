export type EventData = {
	id: string;
	title: string;
	date: string;
	location: string;
	description: string;
	attendeeCount: number;
	image: string;
	isFeatured: boolean;
	about?: string;
	featuredSpeaker?: {
		name: string;
		title: string;
		bio: string;
		image: string;
	};
	schedule?: {
		time: string;
		title: string;
		description: string;
	}[];
};

export const events: EventData[] = [
	{
		id: "community-innovation-summit-2027",
		title: "Community Innovation Summit",
		date: "2027-03-20",
		location: "Convention Center, Las Vegas, USA",
		description:
			"Join community leaders for a day of ideas, collaboration, and practical conversations about building a brighter future together.",
		attendeeCount: 450,
		image: "/images/home/cta.jpg",
		isFeatured: true,
		about:
			"A day for community leaders, creators, and curious minds to share ideas and turn practical innovation into meaningful progress. Expect thoughtful conversations, hands-on sessions, and time to connect with people working toward a stronger future.",
		featuredSpeaker: {
			name: "Amina Okafor",
			title: "Community Innovation Strategist",
			bio: "Amina helps organizations turn community-led ideas into lasting programs. She brings a practical perspective on collaboration, responsible technology, and inclusive growth.",
			image: "/images/members.jpg",
		},
		schedule: [
			{
				time: "8:30 AM",
				title: "Welcome and registration",
				description: "Check in, meet fellow attendees, and enjoy refreshments.",
			},
			{
				time: "9:30 AM",
				title: "Opening keynote",
				description: "Amina Okafor on building innovation with communities.",
			},
			{
				time: "11:00 AM",
				title: "Ideas into action",
				description: "A collaborative session for sharing practical approaches.",
			},
			{
				time: "1:30 PM",
				title: "Community workshops",
				description: "Small-group workshops followed by closing reflections.",
			},
		],
	},
	{
		id: "leadership-workshop-2027",
		title: "Leadership and Service Workshop",
		date: "2027-02-13",
		location: "Community Hall, Las Vegas, USA",
		description:
			"An interactive workshop for members to strengthen their leadership skills and find new ways to serve their community.",
		attendeeCount: 120,
		image: "/images/pages/event-fallback.jpg",
		isFeatured: false,
	},
	{
		id: "annual-tech-symposium-2026",
		title: "Annual Technology Symposium",
		date: "2026-09-04",
		location: "Convention Center, Las Vegas, USA",
		description:
			"Industry leaders explored the future of AI, decentralized networks, and the evolution of digital ecosystems.",
		attendeeCount: 450,
		image: "/images/pages/event-fallback.jpg",
		isFeatured: true,
	},
	{
		id: "community-service-day-2026",
		title: "Community Service Day",
		date: "2026-11-15",
		location: "Downtown Community Center, Las Vegas, USA",
		description:
			"Members came together for a day of volunteering, connection, and local community support.",
		attendeeCount: 85,
		image: "/images/pages/event-fallback.jpg",
		isFeatured: false,
	},
];

