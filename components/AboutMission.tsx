'use client'

import { motion } from 'framer-motion'
import { Target, Lightbulb, Heart, Users, Globe, Award } from 'lucide-react'
import { cn } from '@/lib/utils'

const missionItems = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To provide world-class education that develops the whole child — intellectually, morally, physically, and socially — preparing them for leadership in a rapidly changing world.',
    color: 'navy',
  },
  {
    icon: Lightbulb,
    title: 'Our Vision',
    description: 'To be the leading institution in Nigeria recognized for academic excellence, character formation, and global citizenship, where every student discovers and fulfills their unique potential.',
    color: 'oxblood',
  },
  {
    icon: Heart,
    title: 'Our Philosophy',
    description: 'We believe every child is uniquely gifted. Our role is to uncover, nurture, and celebrate those gifts within a supportive community that values integrity, compassion, and excellence.',
    color: 'gold',
  },
]

const values = [
  { icon: Award, label: 'Excellence', description: 'Pursuing the highest standards in all endeavors' },
  { icon: Heart, label: 'Integrity', description: 'Acting with honesty and strong moral principles' },
  { icon: Users, label: 'Community', description: 'Building relationships that inspire and support' },
  { icon: Globe, label: 'Global Mindset', description: 'Embracing diversity and international perspectives' },
  { icon: Lightbulb, label: 'Innovation', description: 'Embracing creativity and forward thinking' },
  { icon: Target, label: 'Service', description: 'Contributing positively to society' },
]

export function AboutMission() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="mission-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Mission & Vision</span>
          <h2 id="mission-heading" className="section-title">
            Guiding Principles
          </h2>
        </motion.div>

        {/* Mission/Vision/Philosophy */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {missionItems.map((item, index) => (
            <motion.article
              key={item.title}
              className="card-glow p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div
                className={cn(
                  'inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6',
                  item.color === 'navy' && 'bg-navy/10 text-navy',
                  item.color === 'oxblood' && 'bg-oxblood/10 text-oxblood',
                  item.color === 'gold' && 'bg-gold/10 text-gold'
                )}
                aria-hidden="true"
              >
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-navy mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-heading text-2xl md:text-3xl text-center text-navy mb-10">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.label}
                className="card p-6 text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.08 }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-navy/10 text-navy rounded-2xl mb-5 group-hover:bg-navy group-hover:text-white transition-colors duration-300">
                  <value.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h4 className="font-heading font-semibold text-xl text-navy mb-2">{value.label}</h4>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}