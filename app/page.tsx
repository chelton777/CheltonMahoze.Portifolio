import { HeroSection } from '@/sections/HeroSection'
import { AboutSection } from '@/sections/AboutSection'
import { SkillsSection } from '@/sections/SkillsSection'
import { ProjectsSection } from '@/sections/ProjectsSection'
import { ContactSection } from '@/sections/ContactSection'
import { PremiumNavigation } from '@/components/premium-navigation'
import { LenisProvider } from '@/lib/lenis'
import { ThreeCanvas } from '@/components/three-canvas'

/**
 * Home Page - Premium Portfolio with Modular Sections
 * Architecture: Clean separation of concerns with /sections structure
 * Features: GSAP animations, Lenis smooth scroll, premium design
 */
export default function Home() {
  return (
    <>
      <LenisProvider />
      <main className="min-h-screen relative">
        <PremiumNavigation />
        <HeroSection />
        <AboutSection />
        <ThreeCanvas />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  )
}
