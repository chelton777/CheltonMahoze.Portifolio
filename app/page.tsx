import { HeroSection } from '@/sections/HeroSection'
import { AboutSection } from '@/sections/AboutSection'
import { SkillsSection } from '@/sections/SkillsSection'
import { ProjectsSection } from '@/sections/ProjectsSection'
import { ContactSection } from '@/sections/ContactSection'
import { LogoCloudSection } from '@/sections/LogoCloudSection'
import { PremiumNavigation } from '@/components/premium-navigation'
import { LenisProvider } from '@/lib/lenis'
import { ThreeCanvas } from '@/components/three-canvas'
import { CursorFollower } from '@/components/cursor-follower'
import { ScrollProgress } from '@/components/scroll-progress'

export default function Home() {
  return (
    <>
      <LenisProvider />
      <ScrollProgress />
      <CursorFollower />
      <main className="min-h-screen relative">
        <PremiumNavigation />
        <HeroSection />
        <AboutSection />
        <ThreeCanvas />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
        <LogoCloudSection />
      </main>
    </>
  )
}
