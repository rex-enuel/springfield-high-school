import type { Metadata, Viewport } from 'next'
import { Poppins, Outfit } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Springfield High School | Excellence in Education Since 2018',
    template: '%s | Springfield High School',
  },
  description: 'Springfield High School, 20 Mayne Avenue, Calabar. Nurturing potential, building character, and inspiring lifelong learning. Admissions open for 2025/2026.',
  keywords: ['Springfield High School', 'Calabar', 'Cross River State', 'Secondary School', 'Admissions', 'Education', 'Nigeria'],
  authors: [{ name: 'Springfield High School' }],
  creator: 'Springfield High School',
  publisher: 'Springfield Gate Learning Home Ltd',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://www.myspringfieldschool.com',
    siteName: 'Springfield High School',
    title: 'Springfield High School | Excellence in Education Since 2018',
    description: 'Springfield High School, 20 Mayne Avenue, Calabar. Nurturing potential, building character, and inspiring lifelong learning.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Springfield High School Campus',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Springfield High School | Excellence in Education Since 2018',
    description: 'Springfield High School, 20 Mayne Avenue, Calabar. Nurturing potential, building character, and inspiring lifelong learning.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: '#000C54',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${outfit.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-body antialiased text-gray-900">
        {children}
      </body>
    </html>
  )
}