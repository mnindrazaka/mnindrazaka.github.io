export const techLabels = {
	nextjs: "Next.js",
	react: "React",
	reactNative: "React Native",
	reasonMl: "ReasonML",
	typescript: "TypeScript",
	nodejs: "Node.js",
	aws: "AWS",
	storybook: "Storybook",
	golang: "Go",
};

export const platformLabels = {
	web: "web",
	mobile: "mobile",
};

export type Tech = keyof typeof techLabels;
export type Platform = keyof typeof platformLabels;
