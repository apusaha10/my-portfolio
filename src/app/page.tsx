import ColorfulNavbar from '@/components/ColorfulNavbar'
import ColorfulHero from '@/components/ColorfulHero'
import SkillsSection from '@/components/SkillsSection'
import ColorfulProjects from '@/components/ColorfulProjects'
import TestimonialsSection from '@/components/TestimonialsSection'
import ContactCTA from '@/components/ContactCTA'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
      <ColorfulNavbar />
      <ColorfulHero />
      <SkillsSection />
      <ColorfulProjects />
      <TestimonialsSection />
      <ContactCTA />
    </div>
  )
}