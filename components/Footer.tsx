import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail, GraduationCap, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'

const footerLinks = {
  quickLinks: [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '#about' },
    { name: 'Admissions', href: '#admissions' },
    {name: 'Academics', href: '#academics' },
    { name: 'News', href: '#news' },
    { name: 'Contact', href: '#contact' },
  ],
  admissions: [
    { name: 'Application Process', href: '#admissions' },
    { name: 'Requirements', href: '#admissions' },
    { name: 'Fees & Scholarships', href: '#admissions' },
    { name: 'FAQs', href: '#admissions' },
    { name: 'Schedule a Visit', href: '#contact' },
  ],
  academics: [
    { name: 'Junior Secondary', href: '#academics' },
    { name: 'Senior Secondary', href: '#academics' },
    { name: 'Curriculum', href: '#academics' },
    { name: 'Examinations', href: '#academics' },
    { name: 'Special Programs', href: '#academics' },
  ],
  resources: [
    { name: 'Parent Portal', href: '#' },
    { name: 'Student Portal', href: '#' },
    { name: 'Staff Portal', href: '#' },
    { name: 'Calendar', href: '#' },
    { name: 'Policies', href: '#' },
  ],
}

const socialLinks = [
  { name: 'Facebook', href: 'https://www.facebook.com/sjscalabar/', icon: Facebook },
  { name: 'Instagram', href: 'https://www.instagram.com/manahjudy/', icon: Instagram },
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'YouTube', href: '#', icon: Youtube },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white" role="contentinfo">
      <div className="container-custom py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="Springfield High School Home">
              <GraduationCap className="w-10 h-10 text-gold" aria-hidden="true" />
              <span className="font-heading font-bold text-xl lg:text-2xl">Springfield High School</span>
            </Link>
            <p className="text-secondary-light text-base leading-relaxed mb-6 max-w-xs">
              Nurturing potential, building character, and inspiring lifelong learning at 20 Mayne Avenue, Calabar since 2018.
            </p>
            <div className="flex items-center gap-2 text-sm text-secondary-light mb-4">
              <Shield className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>Springfield Gate Learning Home Ltd (RC 2654183)</span>
            </div>
            <div className="flex items-center gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary-light hover:text-gold transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-secondary-light hover:text-gold transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Admissions</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.admissions.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-secondary-light hover:text-gold transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Academics</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.academics.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-secondary-light hover:text-gold transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info Row */}
        <div className="mt-16 pt-8 border-t border-primary-light">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>
                <h4 className="font-heading font-semibold mb-1">Visit Our Campus</h4>
                <p className="text-secondary-light text-sm">
                  20 Mayne Avenue, Esin Ufot Efut<br />
                  Calabar, Cross River State, Nigeria
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>
                <h4 className="font-heading font-semibold mb-1">Call Us</h4>
                <p className="text-secondary-light text-sm">
                  <a href="tel:+2348000000000" className="hover:text-gold transition-colors">+234 800 000 0000</a>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>
                <h4 className="font-heading font-semibold mb-1">Email Us</h4>
                <p className="text-secondary-light text-sm">
                  <a href="mailto:info@springfieldhighschool.edu.ng" className="hover:text-gold transition-colors">info@springfieldhighschool.edu.ng</a>
                </p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-secondary-light">
            <p>&copy; {currentYear} Springfield High School. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-gold transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}