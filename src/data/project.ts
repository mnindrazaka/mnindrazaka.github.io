import type { Platform, Tech } from "./labels";

export type ProjectColor = "orange" | "teal" | "lime" | "ink";

export type Project = {
	title: string;
	slug: string;
	year: number;
	client: string;
	codeUrl: string;
	liveUrl: string;
	credential?: {
		username: {
			label: string;
			value: string;
		};
		password: {
			label: string;
			value: string;
		};
	};
	description: string;
	audience: string;
	result: { value: string; label: string };
	color: ProjectColor;
	cover: { url: string; alt: string };
	problem: string;
	solution: string;
	outcome: string;
	decision: {
		title: string;
		problem: string;
		alternative: string;
		choice: string;
		cost: string;
		source: { url: string; label: string };
	};
	techStacks: Tech[];
	platforms: Platform[];
	features: { title: string; description: string }[];
	usageStatistics: {
		label: string;
		value: string;
	}[];
	screenshotSize: { width: number; height: number };
	screenshots: {
		url: string;
		caption: string;
	}[];
};

const projects: Project[] = [
	{
		title: "Point of Sale System",
		slug: "pos",
		client: "Gatherloop Board Game Cafe",
		codeUrl: "https://github.com/gatherloop/gatherloop-monorepo",
		liveUrl: "https://gatherloop-pos-preview.vercel.app/transactions",
		credential: {
			username: {
				label: "Username",
				value: "demo",
			},
			password: {
				label: "Password",
				value: "demo123",
			},
		},
		year: 2024,
		description:
			"A point of sale system that helps cafe staff manage products, sales, and expenses",
		audience: "For cashiers and baristas",
		result: { value: "20,000+", label: "transactions recorded" },
		color: "orange",
		cover: {
			url: "/covers/pos.avif",
			alt: "Product list in the point of sale system",
		},
		problem:
			"We first recorded customer transactions in Coda. As the records grew, it became slow, because it loaded every transaction at once.",
		solution:
			"A custom system for products, transactions, and expenses. The server does the paging and filtering, so the app only loads what is on screen. Web and mobile share one codebase, so each feature is built once.",
		outcome:
			"Finding a transaction is faster, and staff have recorded more than 20,000 of them so far. The table ordering, inventory, and play time systems are now built on top of it.",
		decision: {
			title: "A small print app instead of a rewrite",
			problem:
				"Baristas kept walking back to the cashier's tablet to check orders. They needed a printed slip, but a web app can't talk to a thermal printer directly.",
			alternative:
				"Refactor the whole system into a native app, just to reach the printer.",
			choice:
				"Build a small separate app in Kotlin that receives the order and prints it. The existing system only had to send a message.",
			cost: "There is one more app to install and keep running next to the printer. That is much less work than a rewrite.",
			source: {
				url: "https://github.com/gatherloop/gatherloop-pos-printer",
				label: "See the print app's code",
			},
		},
		techStacks: ["react", "reactNative", "nextjs", "typescript", "golang"],
		platforms: ["web", "mobile"],
		features: [
			{
				title: "Business Dashboard",
				description:
					"View key business numbers like total transactions, monthly expenses, and budgets",
			},
			{
				title: "Transactions",
				description:
					"Create transactions and filter them by pager number, table number, or payment method",
			},
			{
				title: "Print Invoice",
				description: "Connect with thermal printer and print the invoice",
			},
			{
				title: "Coupon",
				description:
					"Create percentage or fixed-amount coupons for transactions",
			},
			{ title: "Categories", description: "Organize products into categories" },
			{
				title: "Products",
				description:
					"Manage menu items and their variants, such as iced, hot, or flavors",
			},
			{
				title: "Materials",
				description: "Manage the raw materials used in each product",
			},
			{
				title: "COGS (Cost of Goods Sold)",
				description:
					"Calculate each product's cost from the raw materials it uses",
			},
			{
				title: "Expenses",
				description:
					"Record expenses by type, such as operations or stock purchases",
			},
			{
				title: "Cashier Reconciliation",
				description:
					"Compare the POS balance with the actual cash in the register",
			},
			{
				title: "Budgets",
				description: "Allocate expenses using percentage-based budgets",
			},
		],
		usageStatistics: [
			{ label: "transactions", value: "20,000+" },
			{ label: "products", value: "200+" },
			{ label: "materials", value: "150+" },
			{ label: "expenses", value: "2,500+" },
		],
		screenshotSize: { width: 3360, height: 1920 },
		screenshots: [
			{
				url: "/pos/dashboard.avif",
				caption: "Business dashboard",
			},
			{
				url: "/pos/transaction-create.avif",
				caption: "Creating a transaction",
			},
			{
				url: "/pos/transaction-list.avif",
				caption: "Finding a transaction with filters",
			},
			{
				url: "/pos/variant-update.avif",
				caption: "Product materials and cost",
			},
		],
	},
	{
		title: "Board Game Play Time Tracker",
		slug: "bg-time-tracker",
		client: "Gatherloop Board Game Cafe",
		codeUrl: "https://github.com/gatherloop/gatherloop-monorepo",
		liveUrl: "https://gatherloop-pos-preview.vercel.app/rentals",
		credential: {
			username: {
				label: "Username",
				value: "demo",
			},
			password: {
				label: "Password",
				value: "demo123",
			},
		},
		year: 2025,
		description:
			"An RFID ticketing system that tracks how long customers play and calculates what they pay",
		audience: "For game masters",
		result: { value: "65,000+", label: "player-hours tracked" },
		color: "teal",
		cover: {
			url: "/covers/bg-time-tracker.avif",
			alt: "Checkout screen with the total for two play sessions",
		},
		problem:
			"Game masters wrote down when each customer started playing, then worked out the hours and the price at checkout. It was repetitive and slowed down checkout.",
		solution:
			"Each customer gets an RFID ticket. Staff scan it when they start and again when they finish, and the system calculates the time and the price.",
		outcome:
			"Game masters no longer track time or calculate prices by hand. The system has tracked more than 65,000 player-hours, counting each player separately.",
		decision: {
			title: "One price list for every kind of ticket",
			problem:
				"The cafe charges by the hour or for the whole day, with different prices on weekdays and weekends. The old code only knew one price per ticket and had a fixed six-hour limit.",
			alternative:
				"A separate pricing system, with different rules for hourly and all-day tickets.",
			choice:
				"Give each ticket type a simple list: up to this many minutes, pay this much. An all-day ticket is the same list with one line. Prices are saved at check-in, so a later change never affects someone who is already playing.",
			cost: "Staff still choose the weekday or weekend ticket themselves. The system doesn't detect the day.",
			source: {
				url: "https://github.com/gatherloop/gatherloop-monorepo/blob/main/docs/trd-board-game-rental-pricing.md",
				label: "Read the decision document",
			},
		},
		techStacks: ["react", "reactNative", "nextjs", "typescript", "golang"],
		platforms: ["web", "mobile"],
		features: [
			{
				title: "Board Game Ticket Management",
				description: "Manage RFID tickets and assign labels to them",
			},
			{
				title: "Ticket Pricing Management",
				description:
					"Set flexible pricing, such as hourly, all-day pass, or hour packages",
			},
			{
				title: "Check-in and Check-out",
				description:
					"Scan a ticket to start and end play. Play time and price are calculated automatically",
			},
		],
		usageStatistics: [
			{ label: "player-hours, counting each player", value: "65,000+" },
			{ label: "board game transactions", value: "2,500+" },
		],
		screenshotSize: { width: 3360, height: 1920 },
		screenshots: [
			{ url: "/boardgame/ticket-list.avif", caption: "Ticket labels" },
			{
				url: "/boardgame/ticket-pricing.avif",
				caption: "Ticket prices by duration",
			},
			{
				url: "/boardgame/rental-list.avif",
				caption: "Play sessions, with names hidden",
			},
			{
				url: "/boardgame/checkout.avif",
				caption: "Checkout after playing",
			},
		],
	},
	{
		title: "Inventory Management System",
		slug: "inventory",
		client: "Gatherloop Board Game Cafe",
		codeUrl: "https://github.com/gatherloop/gatherloop-monorepo",
		liveUrl: "https://gatherloop-pos-preview.vercel.app/stock-checks",
		credential: {
			username: {
				label: "Username",
				value: "demo",
			},
			password: {
				label: "Password",
				value: "demo123",
			},
		},
		year: 2026,
		description:
			"A stock tracking system that tells cafe staff what to buy, and when",
		audience: "For cafe staff",
		result: { value: "50+", label: "stock checks turned into purchase lists" },
		color: "lime",
		cover: {
			url: "/covers/inventory.avif",
			alt: "Purchase list with the quantity to buy for each material",
		},
		problem:
			"Staff checked every material by hand and worked out how much of each one to buy. Going through the items one by one took a lot of time.",
		solution:
			"A stock check inside the point of sale system. Staff enter what is left, and the system works out what to buy and how much.",
		outcome:
			"The purchase list now comes straight from the stock check, grouped by supplier. Staff have done more than 50 stock checks with it.",
		decision: {
			title: "A simple rule instead of a forecast",
			problem:
				"The system knew the price of each material, but not how much was left or when to buy more.",
			alternative:
				"Subtract ingredients automatically after every sale, and forecast what the cafe will need.",
			choice:
				"Give each material a minimum and a normal amount. Staff count whole packages, and the system lists everything at or below the minimum, with how much to buy.",
			cost: "The numbers are only correct after a count, so someone still has to check the shelves.",
			source: {
				url: "https://github.com/gatherloop/gatherloop-monorepo/blob/main/docs/prd-inventory-management.md",
				label: "Read the decision document",
			},
		},
		techStacks: ["react", "reactNative", "nextjs", "typescript", "golang"],
		platforms: ["web", "mobile"],
		features: [
			{
				title: "Supplier Management",
				description:
					"Manage suppliers and their purchase channels, such as online store, offline store, or delivery",
			},
			{
				title: "Stock Check Management",
				description:
					"Perform daily, weekly, or monthly stock checks to keep materials available",
			},
			{
				title: "Purchase List",
				description:
					"Generate a purchase list automatically from stock check results",
			},
		],
		usageStatistics: [
			{ label: "suppliers", value: "20" },
			{ label: "stock checks", value: "50+" },
			{ label: "purchase lists", value: "50+" },
		],
		screenshotSize: { width: 3360, height: 1920 },
		screenshots: [
			{
				url: "/inventory/stock-check.avif",
				caption: "Checking stock",
			},
			{
				url: "/inventory/purchase-list.avif",
				caption: "Purchase list from a stock check",
			},
			{ url: "/inventory/material-list.avif", caption: "Materials" },
			{
				url: "/inventory/supplier-list.avif",
				caption: "Suppliers, with phone numbers hidden",
			},
		],
	},
	{
		title: "Table Ordering System",
		slug: "table-ordering",
		client: "Gatherloop Board Game Cafe",
		codeUrl: "https://github.com/gatherloop/gatherloop-monorepo",
		liveUrl: "https://gatherloop-order-preview.vercel.app/t/W1A19QVFE3",
		year: 2026,
		description:
			"A web app that lets customers order from their table. Orders go straight into the POS system",
		audience: "For customers",
		result: {
			value: "892",
			label: "orders placed from the table by 382 customers",
		},
		color: "ink",
		cover: {
			url: "/covers/table-ordering.avif",
			alt: "Coffee menu that customers see on their phone",
		},
		problem:
			"The bar is on the first floor, but there are seats on the second. Customers upstairs had to walk down to order, so they had a reason not to order again.",
		solution:
			"Customers scan the QR code on their table, choose from the menu, and pay by QRIS or cash. They get a WhatsApp message when the order is ready to pick up.",
		outcome:
			"So far, 382 customers have placed 892 orders from their tables. Each order goes straight into the point of sale system, so staff don't have to type it again.",
		decision: {
			title: "No app and no account",
			problem:
				"People won't install an app or sign up just to order a coffee. But the system still has to know which order belongs to whom.",
			alternative: "Customer accounts with a login, or a mobile app.",
			choice:
				"A web page that opens from the QR code on the table. The browser gets a random ID, which remembers the cart and past orders.",
			cost: "Customers who switch browsers or clear their data can no longer see their past orders.",
			source: {
				url: "https://github.com/gatherloop/gatherloop-monorepo/blob/main/docs/prd-table-ordering.md",
				label: "Read the decision document",
			},
		},
		techStacks: ["react", "reactNative", "nextjs", "typescript", "golang"],
		platforms: ["web"],
		features: [
			{
				title: "Tables Management",
				description: "Register tables and their numbers",
			},
			{
				title: "Tags",
				description:
					"Label products, such as 'Best Seller', 'New', or 'Barista's Choice', and filter by them",
			},
			{
				title: "Availability",
				description:
					"Mark products or variants as sold out, or update their stock",
			},
			{
				title: "Cash or QRIS Payment",
				description: "Pay with cash or QRIS through the DOKU payment gateway",
			},
			{
				title: "Push Notification for Barista",
				description: "Alert baristas instantly when a table places an order",
			},
			{
				title: "WhatsApp Notification",
				description:
					"Message customers on WhatsApp when their order is ready for pickup",
			},
		],
		usageStatistics: [
			{ label: "orders from the table", value: "892" },
			{ label: "customers", value: "382" },
			{ label: "notifications sent to baristas", value: "1,500+" },
			{ label: "WhatsApp messages sent to customers", value: "786" },
		],
		screenshotSize: { width: 774, height: 1446 },
		screenshots: [
			{ url: "/table-order/menu.avif", caption: "Menu" },
			{ url: "/table-order/cart.avif", caption: "Cart" },
			{
				url: "/table-order/confirmation.avif",
				caption: "Order details and payment method",
			},
			{
				url: "/table-order/payment.avif",
				caption: "QRIS payment",
			},
		],
	},
];

export const getProjects = () => Promise.resolve(projects);

export const getProjectBySlug = (slug: string) =>
	Promise.resolve(projects.find((project) => project.slug === slug));

export const getNextProject = (slug: string): Promise<Project> => {
	const index = projects.findIndex((project) => project.slug === slug);
	return Promise.resolve(projects[(index + 1) % projects.length]);
};
