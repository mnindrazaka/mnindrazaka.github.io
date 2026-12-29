import { createFileRoute, notFound } from "@tanstack/react-router";
import { getNextProject, getProjectBySlug } from "#/data/project";
import { getPageSeo } from "#/lib/seo";
import { CaseStudyScreen } from "#/screens/CaseStudyScreen";

export const Route = createFileRoute("/projects/$slug")({
	component: RouteComponent,
	loader: async ({ params }) => {
		const project = await getProjectBySlug(params.slug);
		if (!project) throw notFound();
		return { project, nextProject: await getNextProject(params.slug) };
	},
	head: ({ loaderData }) =>
		loaderData
			? getPageSeo({
					title: `${loaderData.project.title} | M. Nindra Zaka`,
					description: loaderData.project.description,
					path: `/projects/${loaderData.project.slug}/`,
				})
			: {},
});

function RouteComponent() {
	const { project, nextProject } = Route.useLoaderData();
	return <CaseStudyScreen project={project} nextProject={nextProject} />;
}
