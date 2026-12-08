import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ContactHero } from '@/components/ContactHero'
import { ContactInfo } from '@/components/ContactInfo'
import { ContactForm } from '@/components/ContactForm'
import { ContactMap } from '@/components/ContactMap'
import { CTASection } from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Contact Us | Springfield High School Calabar',
  description: 'Get in touch with Springfield High School Calabar. Visit us at 20 Mayne Avenue, call +234 803 123 4567, or email info@springfieldhighschool.com. We\'d love to hear from you.',
  openGraph: {
    title: 'Contact Us | Springfield High School Calabar',
    description: 'Get in touch with Springfield High School Calabar. Visit, call, or email us.',
    type: 'website',
  },
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <ContactHero />
        <ContactInfo />
        <ContactForm />
        <ContactMap />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}