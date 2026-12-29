export function AboutSection() {
	return (
		<section id="about" className="bg-shelf">
			<div className="page-width grid items-center gap-10 py-20 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-16 md:py-28 lg:gap-24">
				<img
					src="/hero.avif"
					alt="Aka working on a laptop at a cafe table, with a cup of coffee"
					width={1041}
					height={1511}
					loading="lazy"
					className="aspect-4/5 w-full max-w-sm rounded-lg object-cover object-[50%_75%]"
				/>
				<div className="max-w-[38rem] text-xl leading-relaxed text-pretty">
					<h2 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
						About me
					</h2>
					<p className="mt-5">
						My full name is M. Nindra Zaka, but call me Aka. I love building
						real software that solves a real business problem. I'm curious about
						the code, and just as curious about the people who use it and how
						the business works.
					</p>
					<p className="mt-4">
						I used to be a perfectionist who wanted to apply every best practice
						I knew. Running a cafe changed that. I still care about quality, but
						first I ask what the business needs, now and in the long term.
					</p>
					<p className="mt-4">
						My background is frontend, and today I build the whole product: web
						and mobile apps in React, and APIs in Go and Node.js.
					</p>
				</div>
			</div>
		</section>
	);
}
