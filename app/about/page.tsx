import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AboutHero } from '@/components/AboutHero'
import { AboutMission } from '@/components/AboutMission'
import { AboutValues } from '@/components/AboutValues'
import { AboutHistory } from '@/components/AboutHistory'
import { AboutFacilities } from '@/components/AboutFacilities'
import { CTASection } from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'About Us | Springfield High School Calabar',
  description: 'Learn about Springfield High School\'s mission, values, history, and world-class facilities. A leading co-educational school in Calabar offering Nigerian and British curricula.',
  openGraph: {
    title: 'About Us | Springfield High School Calabar',
    description: 'Learn about Springfield High School\'s mission, values, history, and world-class facilities.',
    type: 'website',
  },
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <AboutHero />
        <AboutMission />
        <AboutValues />
        <AboutHistory />
        <AboutFacilities />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}