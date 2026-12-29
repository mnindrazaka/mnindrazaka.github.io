import { TanStackDevtools } from "@tanstack/react-devtools";
import {
	createRootRoute,
	HeadContent,
	Scripts,
	useLocation,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { SiteFooter } from "#/components/SiteFooter";
import { SiteHeader } from "#/components/SiteHeader";
import { SITE_URL } from "#/lib/seo";
import { NotFoundScreen } from "#/screens/NotFoundScreen";
import appCss from "../styles.css?url";

const GTM_ID = "GTM-N745JSDW";
const GTM_SCRIPT = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{ name: "theme-color", content: "#ffffff" },
			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: "M. Nindra Zaka" },
			{ property: "og:image", content: `${SITE_URL}/share.jpg` },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{
				property: "og:image:alt",
				content:
					"Aka, a product engineer, in front of the game shelves at their board game cafe",
			},
			{ name: "twitter:card", content: "summary_large_image" },
		],
		links: [
			{ rel: "icon", href: "/favicon.ico", sizes: "32x32" },
			{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
			{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: NotFoundScreen,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	// 404.html is served at any unknown address, so it must work without the
	// router, which would otherwise try to match that address and fail
	const isStaticPage = useLocation().pathname === "/404";

	return (
		<html lang="en">
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: fixed Google Tag Manager snippet, no user input */}
				<script dangerouslySetInnerHTML={{ __html: GTM_SCRIPT }} />
				<HeadContent />
			</head>
			<body className="font-sans antialiased wrap-break-word">
				<SiteHeader />
				{children}
				<SiteFooter />
				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
					]}
				/>
				{isStaticPage ? null : <Scripts />}
			</body>
		</html>
	);
}
