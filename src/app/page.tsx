import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { BackgroundAnimation } from "@/components/background-animation"
import { WelcomeModal } from "@/components/welcome-modal"

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <BackgroundAnimation />
      <WelcomeModal />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
  )
}
