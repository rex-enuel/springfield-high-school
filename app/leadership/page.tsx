import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { LeadershipHero } from '@/components/LeadershipHero'
import { LeadershipTeam } from '@/components/LeadershipTeam'
import { LeadershipGovernance } from '@/components/LeadershipGovernance'
import { LeadershipValues } from '@/components/LeadershipValues'
import { CTASection } from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Leadership | Springfield High School Calabar',
  description: 'Meet the leadership team at Springfield High School Calabar. Our dedicated educators and administrators guiding excellence in education since 2018.',
  openGraph: {
    title: 'Leadership | Springfield High School Calabar',
    description: 'Meet the leadership team guiding excellence at Springfield High School.',
    type: 'website',
  },
}

export default function LeadershipPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <LeadershipHero />
        <LeadershipTeam />
        <LeadershipGovernance />
        <LeadershipValues />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}