import { createFileRoute } from "@tanstack/react-router";
import { getDecisions } from "#/data/decision";
import { getExperiences } from "#/data/experience";
import { getNotes } from "#/data/note";
import { getProjects } from "#/data/project";
import { getPageSeo } from "#/lib/seo";
import { HomeScreen } from "#/screens/HomeScreen";

export const Route = createFileRoute("/")({
	component: App,
	head: () => {
		const seo = getPageSeo({
			title: "M. Nindra Zaka, Product Engineer",
			description:
				"Product engineer who runs a board game cafe and builds the software it runs on. Six years of frontend experience in startups, now working across the whole stack.",
			path: "/",
		});
		return {
			meta: seo.meta,
			links: [
				...seo.links,
				{
					rel: "preload",
					as: "image",
					href: "/profile.avif",
					fetchPriority: "high",
				},
			],
		};
	},
	loader: async () => ({
		notes: await getNotes(),
		projects: await getProjects(),
		experiences: await getExperiences(),
		decisions: await getDecisions(),
	}),
});

function App() {
	const { notes, projects, experiences, decisions } = Route.useLoaderData();
	return (
		<HomeScreen
			notes={notes}
			projects={projects}
			experiences={experiences}
			decisions={decisions}
		/>
	);
}
