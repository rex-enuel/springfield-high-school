'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

interface Stat {
  value: string
  label: string
  icon?: React.ReactNode
}

const stats: Stat[] = [
  { value: '7', suffix: '+', label: 'Years of Excellence' },
  { value: '500', suffix: '+', label: 'Students Enrolled' },
  { value: '50', suffix: '+', label: 'Qualified Staff' },
  { value: '100', suffix: '%', label: 'WAEC Pass Rate' },
]

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.section
      ref={ref}
      className="py-16 bg-primary"
      initial={false}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      aria-labelledby="stats-heading"
    >
      <div className="container-custom">
        <h2 id="stats-heading" className="sr-only">Key Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={false}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-2 flex items-baseline justify-center gap-1">
                <span data-counter={stat.value}>{isInView ? stat.value : '0'}</span>
                <span className="text-2xl md:text-3xl lg:text-4xl font-medium">{stat.suffix}</span>
              </div>
              <div className="text-secondary-light text-sm md:text-base font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}