import { Link } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";

export function NotFoundScreen() {
	return (
		<main className="page-width py-20 md:py-32">
			<h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance lg:text-7xl">
				This page doesn't exist
			</h1>
			<p className="mt-6 max-w-[34rem] text-xl leading-relaxed text-pretty">
				The link may be old or mistyped. All my projects are on the home page.
			</p>
			<Button size="xl" className="mt-8" asChild>
				<Link to="/" hash="work">
					See the work
				</Link>
			</Button>
		</main>
	);
}
