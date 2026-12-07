import { portfolioData } from "../data/portfolio";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { InFrameSection } from "../components/InFrameSection";
import { TheatreSection } from "../components/TheatreSection";
import { FilmmakingSection } from "../components/FilmmakingSection";
import { TrainingSection } from "../components/TrainingSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { LeadershipSection } from "../components/LeadershipSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export default function HomePage() {
  const {
    artist,
    castingProfile,
    theatreExperience,
    filmmaking,
    workshopsAndTraining,
    featuredProjects,
    contact,
  } = portfolioData;

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-paper">
      <Navbar />

      <main>
        <HeroSection artist={artist} contact={contact} />
        <AboutSection artist={artist} />
        <InFrameSection castingProfile={castingProfile} />
        <TheatreSection theatreExperience={theatreExperience} />
        <FilmmakingSection filmmaking={filmmaking} />
        <TrainingSection workshopsAndTraining={workshopsAndTraining} />
        <ProjectsSection featuredProjects={featuredProjects} />
        <LeadershipSection leadership={castingProfile.leadership} />
        <ContactSection contact={contact} />
      </main>

      <Footer artist={artist} contact={contact} />
    </div>
  );
}
