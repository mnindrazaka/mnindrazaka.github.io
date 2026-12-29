import { Button } from "#/components/ui/button";

export function HeroSection() {
	return (
		<section className="page-width grid items-center gap-10 pt-6 pb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:gap-12 md:pt-8 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-20">
			<div>
				<h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance lg:text-7xl">
					I run a board game cafe, and I build the software it runs on.
				</h1>
				<p className="mt-6 max-w-[34rem] text-xl leading-relaxed text-pretty">
					I'm Aka, a product engineer. I spent six years as a frontend engineer
					in startups. Now I work across the whole stack, starting with the
					problem rather than the code.
				</p>
				<div className="mt-8 flex flex-wrap gap-3">
					<Button size="xl" className="px-6 md:px-8" asChild>
						<a href="#work">See the work</a>
					</Button>
					<Button
						size="xl"
						variant="secondary"
						className="px-6 md:px-8"
						asChild
					>
						<a href="mailto:mnindrazaka@gmail.com">Email me</a>
					</Button>
				</div>
			</div>
			<img
				src="/profile.avif"
				alt="Aka holding a laptop in front of the board game shelves at Gatherloop"
				width={1057}
				height={1488}
				fetchPriority="high"
				className="aspect-4/5 w-full rounded-lg object-cover object-[50%_15%]"
			/>
		</section>
	);
}
