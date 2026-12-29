const links = [
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/mnindrazaka/" },
	{ label: "GitHub", href: "https://github.com/mnindrazaka" },
	{ label: "Gatherloop on GitHub", href: "https://github.com/gatherloop" },
	{ label: "Substack", href: "https://mnindrazaka.substack.com" },
];

export function SiteFooter() {
	return (
		<footer className="border-t border-white/25 bg-ink text-white">
			<div className="page-width flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
				<p className="text-lg">M. Nindra Zaka, product engineer</p>
				<nav aria-label="Profiles">
					<ul className="flex flex-wrap gap-x-6 text-lg">
						{links.map(({ label, href }) => (
							<li key={href}>
								<a
									href={href}
									className="inline-flex min-h-11 items-center underline-offset-4 decoration-2 hover:underline focus-visible:outline-lime"
								>
									{label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</footer>
	);
}
