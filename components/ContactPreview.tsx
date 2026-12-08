'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react'
import { ContactForm } from './ContactForm'
import { cn } from '@/lib/utils'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: '20 Mayne Avenue, Calabar, Cross River State, Nigeria',
    color: 'navy',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: '+234 803 123 4567\n+234 806 987 6543',
    color: 'oxblood',
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: 'info@springfieldhighschool.com\nadmissions@springfieldhighschool.com',
    color: 'gold',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    details: 'Mon–Fri: 7:30 AM – 4:00 PM\nSat: 9:00 AM – 1:00 PM',
    color: 'navy',
  },
]

export function ContactPreview() {
  return (
    <section id="contact" className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="contact-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Contact Us</span>
          <h2 id="contact-heading" className="section-title">
            Let's Start a Conversation
          </h2>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {contactInfo.map((item, index) => (
            <motion.div
              key={item.title}
              className="card p-6 text-center"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div
                className={cn(
                  'inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 mx-auto',
                  item.color === 'navy' && 'bg-navy/10 text-navy',
                  item.color === 'oxblood' && 'bg-oxblood/10 text-oxblood',
                  item.color === 'gold' && 'bg-gold/10 text-gold'
                )}
                aria-hidden="true"
              >
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-navy mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{item.details}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="card-glow p-8 md:p-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="font-heading text-2xl md:text-3xl text-navy mb-4">
                Send Us a Message
              </h3>
              <p className="text-gray-600 mb-6">
                Have questions about admissions, academics, or our programs? We'd love to hear from you.
                Fill out the form and we'll get back to you within 24 hours.
              </p>
              <div className="space-y-3">
                {[
                  { icon: MapPin, text: '20 Mayne Avenue, Calabar, Cross River State' },
                  { icon: Phone, text: '+234 803 123 4567' },
                  { icon: Mail, text: 'info@springfieldhighschool.com' },
                ].map((item, i) => (
                  <motion.div
                    key={item.text}
                    className="flex items-start gap-3 text-gray-600"
                    initial={false}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  >
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-gray-50 rounded-xl">
                      <item.icon className="w-5 h-5 text-oxblood" aria-hidden="true" />
                    </div>
                    <span>{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link href="/contact" className="btn-secondary inline-flex items-center gap-2">
            View Full Contact Page
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}