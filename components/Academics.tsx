'use client'

import { motion } from 'framer-motion'
import { BookOpen, FlaskConical, Globe, Music, Trophy, Zap, Shield, Users, Award } from 'lucide-react'
import { cn } from '@/lib/utils'

const programs = [
  {
    level: 'Junior Secondary (JS1-JS3)',
    ageRange: 'Ages 10-13',
    curriculum: 'Nigerian + British',
    badge: 'Foundation Years',
    subjects: [
      'English Language & Literature',
      'Mathematics',
      'Basic Science & Technology',
      'Social Studies',
      'Civic Education',
      'French Language',
      'Computer Studies/ICT',
      'Physical & Health Education',
      'Creative Arts',
      'Religious Studies',
    ],
    facilities: ['Science Lab', 'Computer Lab', 'Library', 'Art Studio'],
  },
  {
    level: 'Senior Secondary (SS1-SS3)',
    ageRange: 'Ages 13-16',
    curriculum: 'Nigerian + British (WAEC/NECO/IGCSE)',
    badge: 'Examination Years',
    subjects: [
      'English Language',
      'Mathematics',
      'Further Mathematics',
      'Physics',
      'Chemistry',
      'Biology',
      'Economics',
      'Government',
      'Literature in English',
      'Geography',
      'Commerce',
      'Computer Science',
      'French',
      'Technical Drawing',
      'Food & Nutrition',
    ],
    facilities: ['Physics Lab', 'Chemistry Lab', 'Biology Lab', 'ICT Suite', 'Library', 'Study Hall'],
  },
]

const specialPrograms = [
  {
    icon: FlaskConical,
    title: 'STEM Club',
    description: 'Robotics, coding, scientific research, and participation in national/international STEM competitions.',
    color: 'primary',
  },
  {
    icon: Users,
    title: 'Debate & Public Speaking',
    description: 'Model UN, debate tournaments, leadership training, and communication skills development.',
    color: 'accent',
  },
  {
    icon: Trophy,
    title: 'Sports Academy',
    description: 'Football, basketball, athletics, swimming, and table tennis with professional coaching.',
    color: 'secondary',
  },
  {
    icon: Music,
    title: 'Creative Arts',
    description: 'Music (instruments/choir), drama, dance, and visual arts with annual showcases.',
    color: 'gold',
  },
]

const achievements = [
  { label: 'WAEC/NECO Pass Rate', value: '100%' },
  { label: 'Top 10% in Cross River State', value: 'Consistently' },
  { label: 'University Placement Rate', value: '95%+' },
  { label: 'STEM Competition Awards', value: '15+ Annually' },
]

const examBodies = ['WAEC', 'NECO', 'JAMB', 'Cambridge IGCSE']

export function Academics() {
  return (
    <section id="academics" className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="academics-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Academic Programs</span>
          <h2 id="academics-heading" className="section-title">
            Curriculum Designed for Excellence
          </h2>
        </motion.div>

        {/* Programs */}
        <motion.div
          className="space-y-16 mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {programs.map((program, index) => (
            <motion.article
              key={program.level}
              className="card p-8 md:p-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
                <div>
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-semibold rounded-full mb-3">
                    {program.badge}
                  </span>
                  <h3 className="font-heading font-bold text-2xl md:text-3xl text-gray-900">{program.level}</h3>
                  <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                      {program.ageRange}
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe className="w-4 h-4" aria-hidden="true" />
                      {program.curriculum}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Subjects */}
                <div>
                  <h4 className="font-heading font-semibold text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
                    Core Subjects
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {program.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="px-3 py-1.5 bg-gray-50 text-gray-700 text-sm rounded-lg border border-gray-100 hover:border-primary/50 hover:bg-primary/5 transition-colors"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Facilities */}
                <div>
                  <h4 className="font-heading font-semibold text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <FlaskConical className="w-5 h-5 text-secondary" aria-hidden="true" />
                    Dedicated Facilities
                  </h4>
                  <ul className="space-y-2">
                    {program.facilities.map((facility) => (
                      <li key={facility} className="flex items-center gap-3 text-gray-600">
                        <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" aria-hidden="true" />
                        {facility}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Special Programs */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="font-heading font-semibold text-2xl text-center text-primary mb-12">Special Programs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialPrograms.map((program, index) => (
              <motion.article
                key={program.title}
                className="card p-6 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              >
                <div
                  className={cn(
                    'inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 transition-colors duration-300 group-hover:scale-110',
                    program.color === 'primary' && 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
                    program.color === 'accent' && 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white',
                    program.color === 'secondary' && 'bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white',
                    program.color === 'gold' && 'bg-gold/10 text-gold group-hover:bg-gold group-hover:text-white'
                  )}
                  aria-hidden="true"
                >
                  <program.icon className="w-7 h-7" />
                </div>
                <h4 className="font-heading font-semibold text-lg text-gray-900 mb-2">{program.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          className="bg-primary rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="section-header mb-10">
            <span className="section-label text-gold">Achievements</span>
            <h3 className="section-title text-white">Academic Excellence in Numbers</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              >
                <div className="font-heading font-bold text-4xl md:text-5xl text-white mb-1">{achievement.value}</div>
                <div className="text-secondary-light text-sm md:text-base">{achievement.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Exam Bodies */}
          <div className="mt-12 pt-8 border-t border-primary-light">
            <h4 className="font-heading font-semibold text-white mb-6 text-center">Accredited Examination Bodies</h4>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {examBodies.map((body) => (
                <span
                  key={body}
                  className="px-6 py-2 bg-white/10 border border-white/20 rounded-lg text-white font-medium hover:bg-white/20 transition-colors"
                >
                  {body}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}