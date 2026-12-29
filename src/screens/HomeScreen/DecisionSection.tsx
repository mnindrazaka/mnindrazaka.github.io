import type { Choice, Decisions } from "#/data/decision";

export type DecisionSectionProps = {
	decisions: Decisions;
};

export function DecisionSection({ decisions }: DecisionSectionProps) {
	const { simple, careful, removed } = decisions;

	return (
		<section id="decisions" className="bg-shelf py-20 md:py-28">
			<div className="page-width">
				<h2 className="font-display text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
					Simple where I can, careful where it counts
				</h2>
				<p className="mt-4 max-w-[38rem] text-xl leading-relaxed text-pretty">
					I used to apply every best practice I knew. Now I first ask what goes
					wrong if I keep it simple. These are real choices from the software my
					cafe runs on.
				</p>

				<div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-2 md:gap-12 lg:gap-20">
					<ChoiceList title="Where I kept it simple" choices={simple} />
					<ChoiceList title="Where I was extra careful" choices={careful} />
				</div>

				<article className="mt-16 rounded-lg bg-ink p-7 text-white md:mt-20 md:p-12 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
					<h3 className="font-display text-3xl leading-tight font-extrabold text-balance lg:text-4xl">
						{removed.title}
					</h3>
					<div className="mt-4 lg:mt-0">
						<p className="max-w-[38rem] text-xl leading-relaxed text-pretty">
							{removed.text}
						</p>
						<SourceLink source={removed.source} />
					</div>
				</article>
			</div>
		</section>
	);
}

function ChoiceList({ title, choices }: { title: string; choices: Choice[] }) {
	return (
		<div>
			<h3 className="font-display text-3xl leading-tight font-extrabold">
				{title}
			</h3>
			<ul className="mt-6 flex flex-col gap-7">
				{choices.map((choice) => (
					<li key={choice.title}>
						<h4 className="text-xl font-bold">{choice.title}</h4>
						<p className="mt-1 max-w-[34rem] text-lg leading-relaxed text-pretty">
							{choice.text}
						</p>
						<SourceLink source={choice.source} />
					</li>
				))}
			</ul>
		</div>
	);
}

function SourceLink({ source }: { source: Choice["source"] }) {
	return (
		<a
			href={source.url}
			className="inline-flex min-h-11 items-center text-lg underline decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-current"
		>
			{source.label}
		</a>
	);
}
