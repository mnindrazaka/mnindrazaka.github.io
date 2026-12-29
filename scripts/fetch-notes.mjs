// Refreshes src/data/notes.json before a build.
// If no source answers, the committed file is kept, so the build never depends on Substack.
import { readFile, writeFile } from "node:fs/promises";

const FEED_URL = "https://mnindrazaka.substack.com/feed";
const OUTPUT = new URL("../src/data/notes.json", import.meta.url);
const TIMEOUT_MS = 10_000;

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

const decode = (text) =>
	text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (match, hex, dec, name) => {
		if (hex) return String.fromCodePoint(Number.parseInt(hex, 16));
		if (dec) return String.fromCodePoint(Number(dec));
		return ENTITIES[name] ?? match;
	});

const readTag = (xml, tag) => {
	const value =
		xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1] ?? "";
	const cdata = value.match(/<!\[CDATA\[([\s\S]*?)\]\]>/)?.[1];
	return decode(cdata ?? value).trim();
};

async function request(url) {
	const response = await fetch(url, {
		signal: AbortSignal.timeout(TIMEOUT_MS),
	});
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	return response;
}

async function fromSubstack() {
	const xml = await (await request(FEED_URL)).text();
	return xml
		.split("<item>")
		.slice(1)
		.map((item) => ({
			guid: readTag(item, "guid"),
			title: readTag(item, "title"),
			description: readTag(item, "description"),
			link: readTag(item, "link"),
			pubDate: new Date(readTag(item, "pubDate")).toISOString(),
			imageUrl: decode(item.match(/<enclosure[^>]*url="([^"]+)"/)?.[1] ?? ""),
		}));
}

async function fromRss2Json() {
	const url = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(FEED_URL)}`;
	const { items } = await (await request(url)).json();
	return items.map((item) => ({
		guid: item.guid,
		title: decode(item.title),
		description: decode(item.description),
		link: item.link,
		// rss2json returns UTC as "YYYY-MM-DD HH:mm:ss"
		pubDate: new Date(`${item.pubDate.replace(" ", "T")}Z`).toISOString(),
		imageUrl: item.enclosure?.link ?? "",
	}));
}

// Ask Substack for a web-sized image instead of the original upload
const resizeImage = (url) =>
	url.replace("f_auto,", "w_900,c_limit,f_auto,");

const isValid = (notes) =>
	notes.length > 0 &&
	notes.every((note) => note.guid && note.title && note.link);

async function main() {
	for (const source of [fromSubstack, fromRss2Json]) {
		try {
			const notes = (await source()).map((note) => ({
				...note,
				imageUrl: resizeImage(note.imageUrl),
			}));
			if (!isValid(notes)) throw new Error("the feed was empty or incomplete");
			await writeFile(OUTPUT, `${JSON.stringify(notes, null, "\t")}\n`);
			console.log(`Notes: saved ${notes.length} (${source.name})`);
			return;
		} catch (error) {
			console.warn(`Notes: ${source.name} failed: ${error.message}`);
		}
	}
	const saved = JSON.parse(await readFile(OUTPUT, "utf8"));
	console.warn(`Notes: keeping the ${saved.length} already saved`);
}

await main();
