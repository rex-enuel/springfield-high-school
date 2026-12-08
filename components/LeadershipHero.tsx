'use client'

import { motion } from 'framer-motion'
import { Users, Award, GraduationCap, Shield } from 'lucide-react'

const stats = [
  { value: '50+', label: 'Years Combined Experience', icon: Award },
  { value: '100%', label: 'Cambridge Certified', icon: GraduationCap },
  { value: '15+', label: 'Years Leading Springfield', icon: Shield },
  { value: '2000+', label: 'Students Guided', icon: Users },
]

export function LeadershipHero() {
  return (
    <section className="relative min-h-[40vh] flex items-center hero-bg overflow-hidden" aria-labelledby="leadership-hero-heading">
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
            Meet Our Leaders
          </motion.span>

          <motion.h1
            id="leadership-hero-heading"
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Guiding Excellence
            <br />
            <span className="text-gold">With Vision & Heart</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-white/90 leading-relaxed mb-10 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Our leadership team brings decades of educational excellence, international experience,
            and a shared commitment to nurturing every child's potential.
          </motion.p>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {stats.map((stat, index) => (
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
                <div className="font-heading text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-white/70 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}