'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

const contactItems = [
  {
    icon: MapPin,
    title: 'Visit Our Campus',
    details: [
      '20 Mayne Avenue',
      'Calabar, Cross River State',
      'Nigeria',
    ],
    color: 'navy',
    link: 'https://maps.google.com/?q=20+Mayne+Avenue+Calabar',
    linkText: 'Get Directions',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: [
      '+234 803 123 4567',
      '+234 806 987 6543',
      'WhatsApp: +234 803 123 4567',
    ],
    color: 'oxblood',
    link: 'tel:+2348031234567',
    linkText: 'Call Now',
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: [
      'info@springfieldhighschool.com',
      'admissions@springfieldhighschool.com',
      'principal@springfieldhighschool.com',
    ],
    color: 'gold',
    link: 'mailto:info@springfieldhighschool.com',
    linkText: 'Email Us',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    details: [
      'Monday – Friday: 7:30 AM – 4:00 PM',
      'Saturday: 9:00 AM – 1:00 PM',
      'Sunday & Public Holidays: Closed',
    ],
    color: 'navy',
    link: null,
    linkText: null,
  },
]

export function ContactInfo() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="contact-info-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Contact Information</span>
          <h2 id="contact-info-heading" className="section-title">
            Multiple Ways to Connect
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {contactItems.map((item, index) => (
            <motion.article
              key={item.title}
              className="card p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div
                className={cn(
                  'inline-flex items-center justify-center w-14 h-14 rounded-xl mb-5 mx-auto',
                  item.color === 'navy' && 'bg-navy/10 text-navy',
                  item.color === 'oxblood' && 'bg-oxblood/10 text-oxblood',
                  item.color === 'gold' && 'bg-gold/10 text-gold'
                )}
                aria-hidden="true"
              >
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-navy mb-4">{item.title}</h3>
              <div className="text-gray-600 leading-relaxed whitespace-pre-line mb-5">
                {item.details.map((detail, i) => (
                  <span key={i} className="block">{detail}</span>
                ))}
              </div>
              {item.link && (
                <a
                  href={item.link}
                  target={item.link.startsWith('http') ? '_blank' : undefined}
                  rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 text-sm font-medium transition-colors"
                  style={{ color: `var(--${item.color})` }}
                >
                  {item.linkText}
                </a>
              )}
            </motion.article>
          ))}
        </motion.div>

        {/* Social Media */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-heading text-xl text-navy mb-6">Follow Our Journey</h3>
          <div className="flex items-center justify-center gap-4">
            {[
              { href: 'https://facebook.com/springfieldhighschool', label: 'Facebook', icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              )},
              { href: 'https://instagram.com/springfieldhighschool', label: 'Instagram', icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <circle cx="17.5" cy="6.5" r="1.5" />
                </svg>
              )},
              { href: 'https://twitter.com/springfieldhs', label: 'Twitter', icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              )},
              { href: 'https://youtube.com/springfieldhighschool', label: 'YouTube', icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              )},
              { href: 'https://linkedin.com/school/springfield-high-school', label: 'LinkedIn', icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              )},
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center bg-gray-100 text-gray-600 rounded-xl hover:bg-oxblood hover:text-white transition-all duration-300 group"
                aria-label={social.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}