import { Link } from "@tanstack/react-router";
import type { Project } from "#/data/project";
import { projectColors } from "#/lib/projectColors";

export type ProjectSectionProps = {
	projects: Project[];
};

export function ProjectSection({ projects }: ProjectSectionProps) {
	return (
		<section id="work" className="page-width scroll-mt-6 pb-20 md:pb-28">
			<h2 className="font-display text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
				The software behind the cafe
			</h2>
			<p className="mt-4 max-w-[38rem] text-xl leading-relaxed text-pretty">
				Gatherloop is the board game cafe I opened in 2023. I built these four
				systems to solve problems we had while running it. Pick a box to see the
				problem, what I built, and what happened.
			</p>

			<ul className="mt-10 grid gap-3 rounded-md border border-border bg-background p-3 md:mt-12 md:grid-cols-2 md:gap-5 md:p-5">
				{projects.map((project) => (
					<li
						key={project.slug}
						className="cubby flex items-end justify-center px-4 pt-8 sm:px-10 sm:pt-12"
					>
						<ProjectBox project={project} />
					</li>
				))}
			</ul>
		</section>
	);
}

function ProjectBox({ project }: { project: Project }) {
	return (
		<Link
			to="/projects/$slug"
			params={{ slug: project.slug }}
			className={`${projectColors[project.color]} box-shadow-rest flex h-full w-full max-w-md rounded-t-sm transition-transform duration-200 ease-out motion-safe:hover:-translate-y-4 motion-safe:focus-visible:-translate-y-4`}
		>
			{/* The side of the box */}
			<div className="w-3 shrink-0 bg-black/20 sm:w-4" />
			<div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
				<h3 className="font-display text-3xl leading-tight font-extrabold text-balance">
					{project.title}
				</h3>
				<div className="mt-1 text-lg">{project.audience}</div>
				<img
					src={project.cover.url}
					alt={project.cover.alt}
					width={1000}
					height={750}
					loading="lazy"
					className="mt-5 mb-5 w-full rounded-sm"
				/>
				<div className="mt-auto lg:flex lg:items-baseline lg:gap-3">
					<div className="font-display text-3xl font-extrabold">
						{project.result.value}
					</div>
					<div className="text-lg leading-snug">{project.result.label}</div>
				</div>
			</div>
		</Link>
	);
}
