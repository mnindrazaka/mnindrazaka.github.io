import notes from "./notes.json";

export type Note = {
	guid: string;
	title: string;
	description: string;
	link: string;
	pubDate: string;
	imageUrl: string;
};

// notes.json is refreshed by scripts/fetch-notes.mjs on every build
export const getNotes = (): Promise<Note[]> => Promise.resolve(notes);
