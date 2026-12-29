import type { Decisions } from "#/data/decision";
import type { Experience } from "#/data/experience";
import type { Note } from "#/data/note";
import type { Project } from "#/data/project";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { DecisionSection } from "./DecisionSection";
import { ExperienceSection } from "./ExperienceSection";
import { HeroSection } from "./HeroSection";
import { NoteSection } from "./NoteSection";
import { ProjectSection } from "./ProjectSection";

export type HomeScreenProps = {
	projects: Project[];
	decisions: Decisions;
	experiences: Experience[];
	notes: Note[];
};

export function HomeScreen({
	projects,
	decisions,
	experiences,
	notes,
}: HomeScreenProps) {
	return (
		<main>
			<HeroSection />
			<ProjectSection projects={projects} />
			<DecisionSection decisions={decisions} />
			<ExperienceSection experiences={experiences} />
			<NoteSection notes={notes} />
			<AboutSection />
			<ContactSection />
		</main>
	);
}
