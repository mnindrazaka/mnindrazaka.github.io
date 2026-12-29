import type { Note } from "#/data/note";

// Essays about running the business, in the order they should appear
const FEATURED_LINKS = [
	"https://mnindrazaka.substack.com/p/building-a-business-changed-how-i",
	"https://mnindrazaka.substack.com/p/i-thought-i-was-selling-board-games",
	"https://mnindrazaka.substack.com/p/every-pricing-model-changes-customer",
];
const MAX_OTHER_NOTES = 5;

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "Asia/Jakarta",
});

export type NoteSectionProps = {
	notes: Note[];
};

export function NoteSection({ notes }: NoteSectionProps) {
	const featured = FEATURED_LINKS.flatMap(
		(link) => notes.find((note) => note.link === link) ?? [],
	);
	const others = notes
		.filter((note) => !FEATURED_LINKS.includes(note.link))
		.slice(0, MAX_OTHER_NOTES);

	return (
		<section id="writing" className="page-width py-20 md:py-28">
			<h2 className="font-display text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
				What the cafe taught me
			</h2>
			<p className="mt-4 max-w-[38rem] text-xl leading-relaxed text-pretty">
				I write about customers, pricing, and building software for my own
				business.
			</p>

			<ul className="mt-10 grid gap-10 md:mt-12 md:grid-cols-3 md:gap-8">
				{featured.map((note) => (
					<li key={note.guid}>
						<a href={note.link} className="group block">
							<img
								src={note.imageUrl}
								alt=""
								width={900}
								height={600}
								loading="lazy"
								className="aspect-3/2 w-full rounded-md object-cover"
							/>
							<h3 className="mt-4 font-display text-2xl leading-tight font-extrabold text-balance decoration-2 underline-offset-4 group-hover:underline">
								{note.title}
							</h3>
							<p className="mt-2 text-lg leading-relaxed text-pretty">
								{note.description}
							</p>
						</a>
					</li>
				))}
			</ul>

			<h3 className="mt-16 font-display text-3xl font-extrabold">
				Technical notes
			</h3>
			<ul className="mt-4 divide-y border-y">
				{others.map((note) => (
					<li key={note.guid}>
						<a
							href={note.link}
							className="group block py-4 text-lg sm:flex sm:items-baseline sm:justify-between sm:gap-8"
						>
							<div>
								<h4 className="font-bold decoration-2 underline-offset-4 group-hover:underline">
									{note.title}
								</h4>
								<p className="text-pretty">{note.description}</p>
							</div>
							<time
								dateTime={note.pubDate}
								className="shrink-0 text-base text-muted-foreground"
							>
								{dateFormatter.format(new Date(note.pubDate))}
							</time>
						</a>
					</li>
				))}
			</ul>
			<a
				href="https://mnindrazaka.substack.com"
				className="mt-4 inline-flex min-h-11 items-center text-lg underline decoration-2 underline-offset-4 hover:decoration-4"
			>
				Read everything on Substack
			</a>
		</section>
	);
}
