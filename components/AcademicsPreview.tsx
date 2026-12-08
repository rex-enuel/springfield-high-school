'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BookOpen, FlaskConical, Music, Code, Globe, Trophy, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const programs = [
  {
    icon: BookOpen,
    title: 'Nigerian Curriculum',
    description: 'WAEC, NECO, and BECE preparation with consistent 100% pass rates and top national rankings.',
    color: 'navy',
    link: '/academics#nigerian',
  },
  {
    icon: Globe,
    title: 'British Curriculum',
    description: 'Cambridge IGCSE and A-Level programs opening pathways to universities worldwide.',
    color: 'oxblood',
    link: '/academics#british',
  },
  {
    icon: FlaskConical,
    title: 'STEM Excellence',
    description: 'Advanced science labs, robotics, coding, and mathematics olympiad training programs.',
    color: 'gold',
    link: '/academics#stem',
  },
  {
    icon: Music,
    title: 'Creative Arts',
    description: 'Music, drama, visual arts, and dance with annual productions and exhibitions.',
    color: 'navy',
    link: '/academics#arts',
  },
  {
    icon: Code,
    title: 'Digital Literacy',
    description: 'ICT suites, programming, digital design, and Microsoft certifications for all students.',
    color: 'oxblood',
    link: '/academics#digital',
  },
  {
    icon: Trophy,
    title: 'Sports & Leadership',
    description: 'Comprehensive sports program, prefect system, and Duke of Edinburgh awards.',
    color: 'gold',
    link: '/academics#sports',
  },
]

const achievements = [
  { label: 'WAEC Pass Rate', value: '100%' },
  { label: 'IGCSE A*-A Grades', value: '78%' },
  { label: 'University Placement', value: '95%+' },
  { label: 'Olympiad Medals', value: '40+' },
]

export function AcademicsPreview() {
  return (
    <section id="academics" className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="academics-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Academics</span>
          <h2 id="academics-heading" className="section-title">
            Dual Curriculum Excellence
          </h2>
        </motion.div>

        {/* Achievements Bar */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.label}
              className="text-center p-6 bg-gray-50 rounded-xl"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-oxblood font-heading mb-2">
                {achievement.value}
              </div>
              <div className="text-sm text-gray-600 font-medium">{achievement.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Programs Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {programs.map((program, index) => (
            <motion.article
              key={program.title}
              className="card p-6 group"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.08 }}
            >
              <div
                className={cn(
                  'inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-colors duration-300 group-hover:scale-110',
                  program.color === 'navy' && 'bg-navy/10 text-navy group-hover:bg-navy group-hover:text-white',
                  program.color === 'oxblood' && 'bg-oxblood/10 text-oxblood group-hover:bg-oxblood group-hover:text-white',
                  program.color === 'gold' && 'bg-gold/10 text-gold group-hover:bg-gold group-hover:text-navy'
                )}
                aria-hidden="true"
              >
                <program.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-navy mb-3">{program.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{program.description}</p>
              <Link
                href={program.link}
                className="inline-flex items-center gap-1 text-sm font-medium text-oxblood hover:text-navy transition-colors"
              >
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link href="/academics" className="btn-secondary inline-flex items-center gap-2">
            Explore All Programs
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}