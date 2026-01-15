import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import SkillsSection from "@/components/skills-section"
import DashboardSection from "@/components/dashboard-section"
import ProjectsSection from "@/components/projects-section"
import PhotoGallery from "@/components/photo-gallery"
import MiniGame from "@/components/mini-game"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import AIChatbot from "@/components/ai-chatbot"
import { PWAInstaller } from "@/components/pwa-installer"
import ThemeToggle from "@/components/theme-toggle"

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <ThemeToggle />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <DashboardSection />
      <ProjectsSection />
      <PhotoGallery />
      <MiniGame />
      <ContactSection />
      <Footer />
      <AIChatbot />
      <PWAInstaller />
    </main>
  )
}
