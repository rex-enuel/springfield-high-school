import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { NewsHero } from '@/components/NewsHero'
import { NewsGrid } from '@/components/NewsGrid'
import { NewsCategories } from '@/components/NewsCategories'
import { NewsletterSignup } from '@/components/NewsletterSignup'
import { CTASection } from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'News & Events | Springfield High School Calabar',
  description: 'Stay updated with the latest news, events, and achievements from Springfield High School Calabar. Academic excellence, sports victories, community events, and more.',
  openGraph: {
    title: 'News & Events | Springfield High School Calabar',
    description: 'Latest news, events, and achievements from Springfield High School.',
    type: 'website',
  },
}

export default function NewsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <NewsHero />
        <NewsCategories />
        <NewsGrid />
        <NewsletterSignup />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}