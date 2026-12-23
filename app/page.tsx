import AboutSection from "./sections/AboutSection";
import CareerSection from "./sections/CareerSection";
import ProjectsSection from "./sections/ProjectsSection";
import SkillsSection from "./sections/SkillsSection";
import HeroSection from "./sections/HeroSection";
import ContactSection from "./sections/ContactSection";
import OperationsSection from "./sections/OperationsSection";

export default function Home() {
  return (
    <div className="wrap split">
      <HeroSection />
      <main>
        <AboutSection />
        <OperationsSection />
        <ProjectsSection />
        <CareerSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </div>
  );
}
