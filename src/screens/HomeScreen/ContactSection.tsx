import { Mail } from "lucide-react";
import { LinkedinIcon } from "#/components/icons/lucide-linkedin";
import { Button } from "#/components/ui/button";

export function ContactSection() {
	return (
		<section id="contact" className="bg-lime text-ink">
			<div className="page-width py-20 md:py-28">
				<h2 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance lg:text-7xl">
					Hiring a product engineer?
				</h2>
				<p className="mt-6 max-w-[38rem] text-xl leading-relaxed text-pretty">
					I'm open to remote product engineer and fullstack engineer roles
					anywhere in the world: full-time, part-time, or contract. Tell me what
					you're building and which problem you want solved.
				</p>
				<div className="mt-8 flex flex-wrap gap-3">
					<Button
						size="xl"
						className="bg-ink px-6 text-white hover:bg-ink/90 md:px-8"
						asChild
					>
						<a href="mailto:mnindrazaka@gmail.com">
							<Mail aria-hidden="true" />
							Email me
						</a>
					</Button>
					<Button
						size="xl"
						className="bg-white px-6 text-ink hover:bg-white/80 md:px-8"
						asChild
					>
						<a href="https://www.linkedin.com/in/mnindrazaka/">
							<LinkedinIcon aria-hidden="true" />
							LinkedIn
						</a>
					</Button>
				</div>
				<p className="mt-10 max-w-[38rem] text-lg leading-relaxed text-pretty">
					Do you run a cafe or another small business? If taking orders,
					counting stock, or checkout takes too much of your team's time, email
					me about that too.
				</p>
			</div>
		</section>
	);
}
