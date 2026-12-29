import { createFileRoute } from "@tanstack/react-router";
import { NotFoundScreen } from "#/screens/NotFoundScreen";

// Built as 404.html, which GitHub Pages serves for unknown addresses
export const Route = createFileRoute("/404")({
	component: NotFoundScreen,
	head: () => ({
		meta: [
			{ title: "Page not found | M. Nindra Zaka" },
			{ name: "robots", content: "noindex" },
		],
	}),
});
