import type { Tech } from "./labels";

export type Experience = {
	id: number;
	start: number;
	end?: number;
	isCurrent?: boolean;
	role: string;
	company: {
		name: string;
		websiteUrl: string;
		logoUrl: string;
	};
	description: string;
	techStacks: Tech[];
};

const experiences: Experience[] = [
	{
		id: 1,
		start: 2023,
		isCurrent: true,
		role: "Founder and Product Engineer",
		company: {
			name: "Gatherloop",
			websiteUrl: "https://gatherloop.github.io/",
			logoUrl: "/experiences/logo-gatherloop.avif",
		},
		description:
			"I own this board game cafe and build the software it runs on: point of sale, table ordering, inventory, and play time tracking. I decide what to build, ship it, and see for myself whether it helps.",
		techStacks: ["nextjs", "react", "typescript", "golang", "storybook"],
	},
	{
		id: 2,
		start: 2025,
		end: 2026,
		role: "Fullstack Engineer",
		company: {
			name: "ADPList",
			websiteUrl: "https://adplist.org/",
			logoUrl: "/experiences/logo-adplist.avif",
		},
		description:
			"Built features for the mentoring platform across frontend and backend. Moved backend services from Django on EC2 to serverless functions in Node.js.",
		techStacks: ["nextjs", "react", "typescript", "nodejs", "aws", "storybook"],
	},
	{
		id: 3,
		start: 2023,
		end: 2024,
		role: "Lead Frontend Engineer",
		company: {
			name: "KarirLab",
			websiteUrl: "https://www.linkedin.com/company/karirlab/about/",
			logoUrl: "/experiences/logo-karirlab.avif",
		},
		description:
			"Led the frontend team building recruitment products: a resume builder, application tracking, candidate filtering, and paid subscriptions. Contributed to technical planning, architecture decisions, and delivery across teams.",
		techStacks: ["nextjs", "react", "typescript", "nodejs"],
	},
	{
		id: 4,
		start: 2021,
		end: 2023,
		role: "Frontend Engineer",
		company: {
			name: "Ruangguru",
			websiteUrl: "https://www.ruangguru.com/",
			logoUrl: "/experiences/logo-ruangguru.avif",
		},
		description:
			"Worked on Skill Academy, an online course platform, improving its web performance and SEO. Built a design system that let the web and mobile apps share code.",
		techStacks: ["nextjs", "react", "typescript", "nodejs", "reasonMl"],
	},
	{
		id: 5,
		start: 2020,
		role: "Frontend Engineer",
		company: {
			name: "Feedloop",
			websiteUrl: "https://feedloop.ai/",
			logoUrl: "/experiences/logo-feedloop.avif",
		},
		description:
			"Built Kanvas, a no-code platform for making microsites. Its drag-and-drop editor, made with HTML Canvas, let people create campaigns without help from an engineer.",
		techStacks: ["react", "typescript", "nodejs"],
	},
	{
		id: 6,
		start: 2019,
		role: "Frontend Engineer Intern",
		company: {
			name: "Kata.ai",
			websiteUrl: "https://kata.ai",
			logoUrl: "/experiences/logo-kata.avif",
		},
		description:
			"Helped build Natural Language Studio, a platform for creating and managing natural language processing workflows.",
		techStacks: ["react", "typescript", "nodejs"],
	},
];

export const getExperiences = () => Promise.resolve(experiences);
