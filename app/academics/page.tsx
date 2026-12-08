import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AcademicsHero } from '@/components/AcademicsHero'
import { AcademicsCurriculum } from '@/components/AcademicsCurriculum'
import { AcademicsSTEM } from '@/components/AcademicsSTEM'
import { AcademicsArts } from '@/components/AcademicsArts'
import { AcademicsResults } from '@/components/AcademicsResults'
import { CTASection } from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Academics | Springfield High School Calabar',
  description: 'Explore our dual Nigerian and British curriculum, STEM programs, creative arts, and outstanding academic results. Preparing students for global university pathways.',
  openGraph: {
    title: 'Academics | Springfield High School Calabar',
    description: 'Explore our dual curriculum, STEM programs, and outstanding academic results.',
    type: 'website',
  },
}

export default function AcademicsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <AcademicsHero />
        <AcademicsCurriculum />
        <AcademicsSTEM />
        <AcademicsArts />
        <AcademicsResults />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}