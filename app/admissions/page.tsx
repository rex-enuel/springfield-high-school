import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AdmissionsHero } from '@/components/AdmissionsHero'
import { AdmissionsProcess } from '@/components/AdmissionsProcess'
import { AdmissionsRequirements } from '@/components/AdmissionsRequirements'
import { AdmissionsFAQ } from '@/components/AdmissionsFAQ'
import { CTASection } from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Admissions | Springfield High School Calabar',
  description: 'Apply to Springfield High School Calabar. Learn about our admission process, requirements, and key dates. Join our community of excellence for the 2025/2026 academic year.',
  openGraph: {
    title: 'Admissions | Springfield High School Calabar',
    description: 'Apply to Springfield High School Calabar. Learn about our admission process and requirements.',
    type: 'website',
  },
}

export default function AdmissionsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <AdmissionsHero />
        <AdmissionsProcess />
        <AdmissionsRequirements />
        <AdmissionsFAQ />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}