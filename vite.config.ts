import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, type Plugin } from "vite";
import { getProjects } from "#/data/project";
import { SITE_URL } from "#/lib/seo";

const sitemap = (paths: string[]): Plugin => ({
	name: "sitemap",
	apply: "build",
	applyToEnvironment: (environment) => environment.name === "client",
	generateBundle() {
		const urls = paths.map(
			(path) => `<url><loc>${SITE_URL}${path}</loc></url>`,
		);
		this.emitFile({
			type: "asset",
			fileName: "sitemap.xml",
			source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`,
		});
	},
});

const config = defineConfig(async () => {
	const projects = await getProjects();
	return {
		resolve: { tsconfigPaths: true },
		plugins: [
			devtools(),
			nitro({ rollupConfig: { external: [/^@sentry\//] } }),
			sitemap(["/", ...projects.map(({ slug }) => `/projects/${slug}/`)]),
			tailwindcss(),
			tanstackStart({
				prerender: {
					enabled: true,
					crawlLinks: true,
					// Skip in-page links, and files, which prerendering would corrupt
					filter: ({ path }) => !/[#.]/.test(path),
					failOnError: true,
				},
				pages: [
					...projects.map(({ slug }) => ({ path: `/projects/${slug}` })),
					{ path: "/404", prerender: { outputPath: "/404.html" } },
				],
			}),
			viteReact(),
			babel({ presets: [reactCompilerPreset()] }),
		],
	};
});

export default config;
