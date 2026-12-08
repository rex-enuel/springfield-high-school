'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Star, BookOpen, Users, Heart, Globe } from 'lucide-react'

const valueCards = [
  {
    icon: CheckCircle,
    title: 'Academic Rigour',
    description: 'We challenge every student to reach their full intellectual potential through a demanding curriculum, expert teaching, and personalized support.',
    highlight: '100% WAEC/NECO pass rate',
  },
  {
    icon: Star,
    title: 'Character Formation',
    description: 'Beyond academics, we cultivate integrity, resilience, empathy, and leadership through mentorship, service learning, and our house system.',
    highlight: 'Student-led community projects',
  },
  {
    icon: BookOpen,
    title: 'Dual Curriculum',
    description: 'Our unique Nigerian-British curriculum prepares students for both local and international university pathways with seamless transitions.',
    highlight: 'WAEC + IGCSE + A-Levels',
  },
  {
    icon: Users,
    title: 'Inclusive Community',
    description: 'We celebrate diversity and foster belonging where every student feels valued, supported, and empowered to contribute their unique gifts.',
    highlight: '15+ nationalities represented',
  },
  {
    icon: Heart,
    title: 'Pastoral Care',
    description: 'Comprehensive wellbeing support including counseling, health services, and a dedicated house system ensuring no child falls through the cracks.',
    highlight: '1:12 teacher-student ratio',
  },
  {
    icon: Globe,
    title: 'Global Opportunities',
    description: 'International exchanges, university partnerships, and global competitions prepare students for success in an interconnected world.',
    highlight: 'Partner schools in UK, USA, Canada',
  },
]

export function AboutValues() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="values-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Why Choose Us</span>
          <h2 id="values-heading" className="section-title">
            The Springfield Difference
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {valueCards.map((card, index) => (
            <motion.article
              key={card.title}
              className="card p-6 group relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-navy/10 text-navy rounded-xl mb-5 group-hover:bg-navy group-hover:text-white transition-colors duration-300">
                  <card.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-navy mb-3">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{card.description}</p>
                <div className="pt-4 border-t border-gray-100">
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-gold">
                    <CheckCircle className="w-4 h-4" aria-hidden="true" />
                    {card.highlight}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}