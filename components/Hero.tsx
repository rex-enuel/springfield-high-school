'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Mouse, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const stats = [
  { value: '7+', label: 'Years Excellence' },
  { value: '500+', label: 'Students Enrolled' },
  { value: '50+', label: 'Qualified Staff' },
  { value: '100%', label: 'WAEC Pass Rate' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-labelledby="hero-heading">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-secondary" />
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-5" />
        {/* Fallback background image placeholder */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'linear-gradient(135deg, #000C54 0%, #1A2A6E 50%, #A8C9C8 100%)' }}
          aria-hidden="true"
        />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gold/10 rounded-full blur-3xl"
          animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear', delay: 5 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container-custom px-4 py-20">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Badge */}
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-gold text-sm font-medium mb-6"
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            Admissions Open for 2025/2026 Academic Year
          </motion.span>

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight mb-6 text-balance"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Where Excellence{' '}
            <span className="relative">
              <span className="relative z-10">Begins</span>
              <span className="absolute bottom-2 left-0 right-0 h-6 bg-gold/30 -z-10" aria-hidden="true" />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-secondary-light max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Springfield High School &mdash; 20 Mayne Avenue, Calabar. Nurturing potential, building character, and inspiring lifelong learning since 2018.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Link
              href="#admissions"
              className="group btn-primary text-lg px-10 py-4 gap-2"
            >
              Start Application
              <ArrowRight
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#contact"
              className="btn-secondary text-lg px-10 py-4 border-white/30 text-white hover:bg-white/10"
            >
              Schedule a Visit
            </Link>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
              >
                <div className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-1" data-counter={stat.value}>
                  {stat.value}
                </div>
                <div className="text-secondary-light text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-secondary-light animate-bounce"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          aria-hidden="true"
        >
          <Mouse className="w-6 h-10" />
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </div>
    </section>
  )
}