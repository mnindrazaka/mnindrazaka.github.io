import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { DetailRows } from "#/components/DetailRows";
import { Button } from "#/components/ui/button";
import { platformLabels, techLabels } from "#/data/labels";
import type { Project } from "#/data/project";
import { projectColors } from "#/lib/projectColors";

export type CaseStudyScreenProps = {
	project: Project;
	nextProject: Project;
};

export function CaseStudyScreen({
	project,
	nextProject,
}: CaseStudyScreenProps) {
	return (
		<main>
			<OverviewSection project={project} />
			<StorySection project={project} />
			<DecisionSection decision={project.decision} />
			<ScreenshotSection
				screenshots={project.screenshots}
				size={project.screenshotSize}
			/>
			<FeatureSection project={project} />
			<NextProjectSection project={nextProject} />
		</main>
	);
}

function OverviewSection({ project }: { project: Project }) {
	const { credential } = project;
	return (
		<section className={projectColors[project.color]}>
			<div className="page-width grid items-center gap-10 pt-6 pb-16 md:pb-20 lg:grid-cols-2 lg:gap-16">
				<div>
					<Link
						to="/"
						hash="work"
						className="inline-flex min-h-11 items-center gap-2 text-lg underline-offset-4 decoration-2 hover:underline focus-visible:outline-current"
					>
						<ArrowLeft size={20} aria-hidden="true" />
						All projects
					</Link>
					<h1 className="mt-4 font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance lg:text-6xl">
						{project.title}
					</h1>
					<p className="mt-5 max-w-[34rem] text-xl leading-relaxed text-pretty">
						{project.description}. {project.audience}, since {project.year}.
					</p>
					<p className="mt-6">
						<span className="block font-display text-5xl font-extrabold">
							{project.result.value}
						</span>
						<span className="text-xl">{project.result.label}</span>
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<Button
							size="xl"
							className={`${project.color === "ink" ? "" : "bg-ink text-white hover:bg-ink/90"} px-5 focus-visible:outline-current sm:px-6`}
							asChild
						>
							<a href={project.liveUrl}>Try the demo</a>
						</Button>
						<Button
							size="xl"
							className="bg-white px-5 text-ink hover:bg-white/85 focus-visible:outline-current sm:px-6"
							asChild
						>
							<a href={project.codeUrl}>See the code</a>
						</Button>
					</div>
					{credential ? (
						<p className="mt-4 text-lg">
							Log in to the demo with username{" "}
							<strong className="select-all">
								{credential.username.value}
							</strong>{" "}
							and password{" "}
							<strong className="select-all">
								{credential.password.value}
							</strong>
							.
						</p>
					) : null}
				</div>
				<img
					src={project.cover.url}
					alt={project.cover.alt}
					width={1000}
					height={750}
					fetchPriority="high"
					className="w-full rounded-lg"
				/>
			</div>
		</section>
	);
}

function StorySection({ project }: { project: Project }) {
	const parts = [
		{ title: "The problem", text: project.problem },
		{ title: "What I built", text: project.solution },
		{ title: "What happened", text: project.outcome },
	];
	return (
		<section className="page-width flex flex-col gap-10 py-20 md:gap-14 md:py-28">
			{parts.map(({ title, text }) => (
				<div
					key={title}
					className="grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
				>
					<h2 className="font-display text-3xl leading-tight font-extrabold lg:text-4xl">
						{title}
					</h2>
					<p className="max-w-[40rem] text-xl leading-relaxed text-pretty">
						{text}
					</p>
				</div>
			))}
		</section>
	);
}

function DecisionSection({ decision }: { decision: Project["decision"] }) {
	return (
		<section className="bg-shelf">
			<div className="page-width grid gap-6 py-20 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
				<h2 className="font-display text-3xl leading-tight font-extrabold text-balance lg:text-4xl">
					{decision.title}
				</h2>
				<div>
					<DetailRows
						rows={[
							{ label: "Problem", text: decision.problem },
							{ label: "I could have built", text: decision.alternative },
							{ label: "I chose", text: decision.choice },
							{ label: "What it cost", text: decision.cost },
						]}
					/>
					<a
						href={decision.source.url}
						className="mt-3 inline-flex min-h-11 items-center text-lg underline decoration-2 underline-offset-4 hover:decoration-4 sm:ml-[11.5rem]"
					>
						{decision.source.label}
					</a>
				</div>
			</div>
		</section>
	);
}

function ScreenshotSection({
	screenshots,
	size,
}: {
	screenshots: Project["screenshots"];
	size: Project["screenshotSize"];
}) {
	const columns =
		size.height > size.width ? "grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2";
	return (
		<section className="page-width pt-20 md:pt-28">
			<h2 className="font-display text-3xl font-extrabold lg:text-4xl">
				Screenshots
			</h2>
			<ul className={`mt-8 grid gap-x-5 gap-y-10 md:gap-x-8 ${columns}`}>
				{screenshots.map(({ url, caption }) => (
					<li key={url}>
						<a href={url} className="group block">
							<img
								src={url}
								alt=""
								width={size.width}
								height={size.height}
								loading="lazy"
								className="w-full rounded-md border"
							/>
							<span className="mt-3 block text-lg decoration-2 underline-offset-4 group-hover:underline">
								{caption}
								<span className="sr-only"> (open full-size screenshot)</span>
							</span>
						</a>
					</li>
				))}
			</ul>
		</section>
	);
}

function FeatureSection({ project }: { project: Project }) {
	return (
		<section className="page-width py-20 md:py-28">
			<h2 className="font-display text-3xl font-extrabold lg:text-4xl">
				What it does
			</h2>
			<dl className="mt-8 grid gap-x-12 gap-y-7 text-lg leading-relaxed sm:grid-cols-2 lg:grid-cols-3">
				{project.features.map(({ title, description }) => (
					<div key={title}>
						<dt className="font-bold">{title}</dt>
						<dd className="text-pretty">{description}</dd>
					</div>
				))}
			</dl>

			<div className="mt-14 grid gap-10 border-t pt-10 md:grid-cols-2 md:gap-12">
				<div>
					<h2 className="font-display text-2xl font-extrabold">In use today</h2>
					<ul className="mt-3 text-lg leading-relaxed">
						{project.usageStatistics.map(({ label, value }) => (
							<li key={label}>
								<strong>{value}</strong> {label}
							</li>
						))}
					</ul>
				</div>
				<div>
					<h2 className="font-display text-2xl font-extrabold">Built with</h2>
					<p className="mt-3 max-w-[30rem] text-lg leading-relaxed">
						{project.techStacks.map((stack) => techLabels[stack]).join(", ")}.
						Runs on{" "}
						{project.platforms
							.map((platform) => platformLabels[platform])
							.join(" and ")}
						.
					</p>
				</div>
			</div>
		</section>
	);
}

function NextProjectSection({ project }: { project: Project }) {
	return (
		<Link
			to="/projects/$slug"
			params={{ slug: project.slug }}
			className={`${projectColors[project.color]} group block focus-visible:-outline-offset-8 focus-visible:outline-current`}
		>
			<div className="page-width py-14 md:py-20">
				<p className="text-xl">Next project</p>
				<p className="mt-1 font-display text-4xl leading-tight font-extrabold text-balance decoration-4 underline-offset-8 group-hover:underline md:text-5xl">
					{project.title}
				</p>
			</div>
		</Link>
	);
}
