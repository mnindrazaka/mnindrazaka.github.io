export const SITE_URL = "https://mnindrazaka.github.io";

type PageSeo = { title: string; description: string; path: string };

/** Title, description, share card and canonical address of one page */
export const getPageSeo = ({ title, description, path }: PageSeo) => ({
	meta: [
		{ title },
		{ name: "description", content: description },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		{ property: "og:url", content: `${SITE_URL}${path}` },
	],
	links: [{ rel: "canonical", href: `${SITE_URL}${path}` }],
});
