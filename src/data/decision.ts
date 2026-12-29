export type Choice = {
	title: string;
	text: string;
	source: { url: string; label: string };
};

export type Decisions = {
	simple: Choice[];
	careful: Choice[];
	removed: Choice;
};

const REPO_URL = "https://github.com/gatherloop/gatherloop-monorepo";
const DOCS_URL = `${REPO_URL}/blob/main/docs`;

const decisions: Decisions = {
	simple: [
		{
			title: "Printing orders",
			text: "A web app can't talk to a thermal printer. I built one small app that can, instead of rewriting the whole system as a native app.",
			source: {
				url: "https://github.com/gatherloop/gatherloop-pos-printer",
				label: "See the print app",
			},
		},
		{
			title: "Restocking",
			text: "Each material has a minimum and a normal amount. Staff count, and the system lists what to buy. There is no forecasting.",
			source: {
				url: `${DOCS_URL}/prd-inventory-management.md`,
				label: "Read the stock check plan",
			},
		},
		{
			title: "Deployment",
			text: "One server and no automatic rollback. If a release fails, I deploy the last good version again.",
			source: {
				url: `${DOCS_URL}/trd-vps-deployment-automation.md`,
				label: "Read the deployment plan",
			},
		},
	],
	careful: [
		{
			title: "Stock",
			text: "If two customers order the last cookie at the same moment, only one gets it. The other is told it's sold out.",
			source: {
				url: `${DOCS_URL}/prd-product-availability.md`,
				label: "Read the stock plan",
			},
		},
		{
			title: "Prices",
			text: "The price list is saved when a customer starts playing. Changing a price never changes the bill of someone already at a table.",
			source: {
				url: `${DOCS_URL}/trd-board-game-rental-pricing.md`,
				label: "Read the pricing plan",
			},
		},
		{
			title: "Testing",
			text: "Business rules have automated tests, and pull requests run them before I merge. Browser tests go through ordering and paying like a real customer.",
			source: {
				url: `${REPO_URL}/blob/main/docs-site/under-the-hood/testing-strategy.md`,
				label: "Read the testing strategy",
			},
		},
	],
	removed: {
		title: "I deleted a feature I had finished",
		text: "I built digital checklists for opening and closing the cafe, but staff didn't use them. They were used to paper, and we have no manager to tick off every item on a tablet. So I removed the feature, more than 10,000 lines of code. The checklist is now printed and stuck to the wall, and it suits the cafe better.",
		source: {
			url: `${REPO_URL}/commit/b24a47b9a7f89f25f7cfe16fe877dd2dedbe2cc3`,
			label: "See the commit that removed it",
		},
	},
};

export const getDecisions = () => Promise.resolve(decisions);
