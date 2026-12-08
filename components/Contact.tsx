'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Send, GraduationCap, Shield } from 'lucide-react'
import { ContactForm } from './ContactForm'
import { cn } from '@/lib/utils'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Campus',
    details: [
      '20 Mayne Avenue, Esin Ufot Efut',
      'Calabar, Cross River State, Nigeria',
    ],
    color: 'primary',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: [
      '+234 800 000 0000',
      'Mon-Fri: 8:00 AM - 4:00 PM',
    ],
    color: 'accent',
    link: 'tel:+2348000000000',
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: [
      'info@springfieldhighschool.edu.ng',
      'admissions@springfieldhighschool.edu.ng',
    ],
    color: 'secondary',
    link: 'mailto:info@springfieldhighschool.edu.ng',
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="contact-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Get in Touch</span>
          <h2 id="contact-heading" className="section-title">
            We'd Love to Hear From You
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-8 mb-12">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="card p-6 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:scale-110',
                        item.color === 'primary' && 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
                        item.color === 'accent' && 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white',
                        item.color === 'secondary' && 'bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white'
                      )}
                      aria-hidden="true"
                    >
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">{item.title}</h3>
                      <div className="space-y-1 text-gray-600">
                        {item.details.map((detail, i) => (
                          <p key={i} className="text-sm">
                            {item.link ? (
                              <a href={item.link} className="hover:text-accent transition-colors">{detail}</a>
                            ) : (
                              detail
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* School Info */}
            <motion.div
              className="card p-6 bg-primary/5 border-primary/20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-primary flex-shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-heading font-semibold text-primary">Official Registration</h3>
                  <p className="text-gray-600 text-sm">
                    Registered as <strong>Springfield Gate Learning Home Ltd</strong> (RC 2654183, 20 Sep 2018)
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              className="mt-8 aspect-video bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="text-center p-8">
                <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" aria-hidden="true" />
                <p className="text-gray-500">Google Maps Embed</p>
                <p className="text-sm text-gray-400 mt-1">20 Mayne Avenue, Calabar</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}