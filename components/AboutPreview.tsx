'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { GraduationCap, Heart, Building2, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const features = [
  {
    icon: GraduationCap,
    title: 'Academic Excellence',
    description: 'Rigorous Nigerian and British curriculum preparing students for global opportunities with 100% WAEC/NECO pass rates.',
    color: 'navy',
  },
  {
    icon: Heart,
    title: 'Character Development',
    description: 'Values-based education shaping responsible global citizens through leadership programs, community service, and mentorship.',
    color: 'oxblood',
  },
  {
    icon: Building2,
    title: 'Modern Facilities',
    description: 'State-of-the-art science labs, ICT suites, library, sports complex, and creative arts studios on our Calabar campus.',
    color: 'gold',
  },
]

export function AboutPreview() {
  return (
    <section id="about" className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="about-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">About Us</span>
          <h2 id="about-heading" className="section-title">
            Excellence in Education Since 2018
          </h2>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              className="card-glow p-8 text-center group"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <div
                className={cn(
                  'inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-colors duration-300 group-hover:scale-110',
                  feature.color === 'navy' && 'bg-navy/10 text-navy group-hover:bg-navy group-hover:text-white',
                  feature.color === 'oxblood' && 'bg-oxblood/10 text-oxblood group-hover:bg-oxblood group-hover:text-white',
                  feature.color === 'gold' && 'bg-gold/10 text-gold group-hover:bg-gold group-hover:text-navy'
                )}
                aria-hidden="true"
              >
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-navy mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA to full About page */}
        <motion.div
          className="text-center"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link href="/about" className="btn-secondary inline-flex items-center gap-2">
            Learn More About Us
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}