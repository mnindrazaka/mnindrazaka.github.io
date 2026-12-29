import { Link } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";

const links = [
	{ label: "Work", hash: "work" },
	{ label: "How I decide", hash: "decisions" },
	{ label: "Experience", hash: "experience" },
	{ label: "Writing", hash: "writing" },
];

export function SiteHeader() {
	return (
		<header className="bg-background text-foreground">
			<div className="page-width flex flex-wrap items-center justify-between gap-x-8 py-3 md:py-4">
				<Link
					to="/"
					className="font-display text-2xl font-extrabold py-2 pr-2"
					aria-label="Aka, home page"
				>
					Aka
				</Link>
				<nav
					aria-label="Main"
					className="order-last basis-full md:order-none md:basis-auto md:ml-auto"
				>
					<ul className="flex flex-wrap gap-x-4 md:gap-x-8 md:text-lg">
						{links.map(({ label, hash }) => (
							<li key={hash}>
								<Link
									to="/"
									hash={hash}
									className="inline-flex min-h-11 items-center underline-offset-4 decoration-2 hover:underline"
								>
									{label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
				<Button asChild size="lg" variant="secondary" className="h-11">
					<a href="mailto:mnindrazaka@gmail.com">Email me</a>
				</Button>
			</div>
		</header>
	);
}
