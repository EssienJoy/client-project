export type MemberDepartment = "National Executive" | "Board of Trustees";

export type Member = {
	id: number;
	name: string;
	role: string;
	department: MemberDepartment;
	pastOfficer: boolean;
};

export const members: Member[] = [
	{
		id: 1,
		name: "Chap. Gen. Julianah Enebeli Ebube",
		role: "Commandant General, CODEBASE",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 2,
		name: "Memary John",
		role: "Youth Programs",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 3,
		name: "Memo Member",
		role: "Education & Training",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 4,
		name: "Memo Gracious",
		role: "Events & Fellowship",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 5,
		name: "Huwan Xienpi",
		role: "Community Care",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 6,
		name: "John Grace",
		role: "Member Support",
		department: "National Executive",
		pastOfficer: false,
	},
	{
		id: 7,
		name: "Member",
		role: "Trustee",
		department: "Board of Trustees",
		pastOfficer: false,
	},
];
