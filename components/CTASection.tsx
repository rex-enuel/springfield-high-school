'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-20 md:py-28 lg:py-32 relative overflow-hidden" aria-labelledby="cta-heading">
      <div className="absolute inset-0 hero-bg" />
      <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-oxblood/80 to-navy/90" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse-gold" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gold/5 rounded-full blur-3xl animate-pulse-gold" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="container-custom relative z-10 text-center">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block px-4 py-2 bg-gold/20 text-gold text-sm font-semibold rounded-full mb-6 border border-gold/30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Ready to Join Us?
          </motion.span>

          <motion.h2
            id="cta-heading"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Start Your Child\'s Journey
            <br />
            <span className="text-gold">Towards Excellence</span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-white/80 leading-relaxed mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Join a community that nurtures academic brilliance, builds character, and opens doors to global opportunities.
            Applications for the 2025/2026 academic year are now open.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link href="/admissions" className="btn-gold px-10 py-4 text-lg w-full sm:w-auto">
              Apply Now
              <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-secondary px-10 py-4 text-lg w-full sm:w-auto bg-white/10 border-white/30 text-white hover:bg-white/20">
              Get More Information
            </Link>
          </motion.div>

          {/* Quick Contact Info */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-8 text-white/70 text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>20 Mayne Avenue, Calabar</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>+234 803 123 4567</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>info@springfieldhighschool.com</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}