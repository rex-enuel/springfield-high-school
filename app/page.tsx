import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { StatsBar } from '@/components/StatsBar'
import { AboutPreview } from '@/components/AboutPreview'
import { LeadershipPreview } from '@/components/LeadershipPreview'
import { AdmissionsPreview } from '@/components/AdmissionsPreview'
import { AcademicsPreview } from '@/components/AcademicsPreview'
import { NewsPreview } from '@/components/NewsPreview'
import { ContactPreview } from '@/components/ContactPreview'
import Link from 'next/link'

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <StatsBar />
        <AboutPreview />
        <LeadershipPreview />
        <AdmissionsPreview />
        <AcademicsPreview />
        <NewsPreview />
        <ContactPreview />
      </main>
      <Footer />
    </>
  )
}