'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Calendar, Users, Award, Star } from 'lucide-react'

const highlights = [
  { icon: Award, label: '100%', desc: 'WAEC Pass Rate' },
  { icon: Users, label: '1:12', desc: 'Teacher-Student Ratio' },
  { icon: Star, label: '78%', desc: 'IGCSE A*-A Grades' },
  { icon: Calendar, label: '15+', desc: 'Years of Excellence' },
]

export function AdmissionsHero() {
  return (
    <section className="relative min-h-[50vh] flex items-center hero-bg overflow-hidden" aria-labelledby="admissions-hero-heading">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60" />
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse-gold" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-oxblood/20 rounded-full blur-3xl animate-pulse-gold" style={{ animationName: 'pulseGold' }} />
      </div>

      <div className="container-custom relative z-10 py-20">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-gold text-sm font-semibold mb-6 border border-white/20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Applications Open for 2025/2026
          </motion.span>

          <motion.h1
            id="admissions-hero-heading"
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Join a Legacy of
            <br />
            <span className="text-gold">Excellence</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-white/90 leading-relaxed mb-10 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Springfield High School welcomes applications from ambitious students ready to embrace
            academic challenge, character development, and global opportunities.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link href="#apply" className="btn-gold px-8 py-4 text-lg">
              Start Application
              <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-secondary px-8 py-4 text-lg bg-white/10 border-white/30 text-white hover:bg-white/20">
              Schedule a Tour
            </Link>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {highlights.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl mb-3">
                  <stat.icon className="w-6 h-6 text-gold" aria-hidden="true" />
                </div>
                <div className="font-heading text-3xl font-bold text-white">{stat.label}</div>
                <div className="text-white/70 text-sm font-medium">{stat.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}