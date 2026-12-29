import type { Experience } from "#/data/experience";
import { techLabels } from "#/data/labels";

export type ExperienceSectionProps = {
	experiences: Experience[];
};

const formatYears = ({ start, end, isCurrent }: Experience) => {
	if (isCurrent) return `${start} to now`;
	return end ? `${start} to ${end}` : `${start}`;
};

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
	return (
		<section id="experience" className="page-width py-20 md:py-28">
			<h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
				Experience
			</h2>
			<p className="mt-4 max-w-[38rem] text-xl leading-relaxed text-pretty">
				I started in frontend, went on to lead a frontend team, and now work
				across the whole stack.
			</p>

			<ol className="mt-10 divide-y border-y md:mt-12">
				{experiences.map((experience) => (
					<li
						key={experience.id}
						className="grid gap-4 py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
					>
						<div className="flex items-start gap-4">
							<img
								src={experience.company.logoUrl}
								alt=""
								width={56}
								height={56}
								loading="lazy"
								className="size-14 shrink-0 rounded-md border bg-white object-contain p-1.5"
							/>
							<div>
								<h3 className="font-display text-2xl leading-tight font-extrabold text-balance">
									{experience.role}
								</h3>
								<p className="mt-1 text-lg">
									<a
										href={experience.company.websiteUrl}
										className="underline decoration-2 underline-offset-4 hover:decoration-4"
									>
										{experience.company.name}
									</a>
									, {formatYears(experience)}
								</p>
							</div>
						</div>
						<div className="max-w-[40rem] text-lg leading-relaxed">
							<p className="text-pretty">{experience.description}</p>
							<p className="mt-2 text-base text-muted-foreground">
								{experience.techStacks
									.map((techStack) => techLabels[techStack])
									.join(", ")}
							</p>
						</div>
					</li>
				))}
			</ol>
		</section>
	);
}
