'use client'

import { motion } from 'framer-motion'
import { Calendar, Award, Building2, Globe, Users, BookOpen } from 'lucide-react'

const timeline = [
  {
    year: '2018',
    title: 'Foundation Established',
    description: 'Springfield Gate Learning Home Ltd founded with a vision to provide world-class education in Calabar. Groundbreaking ceremony for the permanent campus at 20 Mayne Avenue.',
    icon: Building2,
    color: 'navy',
  },
  {
    year: '2019',
    title: 'First Academic Year',
    description: 'Doors opened to pioneer students across Nursery, Primary, and Junior Secondary. Nigerian curriculum launched with specialist teachers in all core subjects.',
    icon: BookOpen,
    color: 'oxblood',
  },
  {
    year: '2020',
    title: 'British Curriculum Added',
    description: 'Cambridge International accreditation achieved. IGCSE program launched alongside WAEC/NECO, creating our unique dual-curriculum pathway.',
    icon: Globe,
    color: 'gold',
  },
  {
    year: '2021',
    title: 'STEM Centre Opened',
    description: 'State-of-the-art Science and Technology Centre inaugurated with robotics lab, coding suite, and advanced physics/chemistry/biology laboratories.',
    icon: Award,
    color: 'navy',
  },
  {
    year: '2022',
    title: 'First IGCSE Cohort Graduates',
    description: 'Inaugural IGCSE class achieves 78% A*-A grades. 95% university placement rate with graduates admitted to top universities in Nigeria, UK, USA, and Canada.',
    icon: Award,
    color: 'oxblood',
  },
  {
    year: '2023',
    title: 'Sports Complex Completed',
    description: 'Olympic-standard sports complex opens featuring swimming pool, basketball courts, football pitch, and athletics track. Inter-house sports becomes annual flagship event.',
    icon: Users,
    color: 'gold',
  },
  {
    year: '2024',
    title: 'National Robotics Champions',
    description: 'STEM club wins National Robotics Olympiad innovation category. Microsoft Showcase School recognition. 15th anniversary celebrations planned for 2025.',
    icon: Award,
    color: 'navy',
  },
]

export function AboutHistory() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="history-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Our Journey</span>
          <h2 id="history-heading" className="section-title">
            A Legacy of Excellence
          </h2>
        </motion.div>

        <motion.div
          className="relative max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Timeline Line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-navy via-gold to-oxblood" aria-hidden="true" />

          <div className="space-y-12 relative">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className="relative pl-16 md:pl-24"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-6 top-2 w-4 h-4 rounded-full border-4 border-white z-10"
                  style={{ borderColor: `var(--${item.color})` }} />

                <div className="card p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div
                      className="px-3 py-1 text-xs font-semibold rounded-full border"
                      style={{
                        backgroundColor: `var(--${item.color})`,
                        color: `var(--${item.color})`,
                        borderColor: `var(--${item.color})`,
                        opacity: 0.1,
                      }}
                    >
                      {item.year}
                    </div>
                    <div
                      className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-xl"
                      style={{ backgroundColor: `var(--${item.color})`, opacity: 0.1 }}
                    >
                      <item.icon className="w-5 h-5" style={{ color: `var(--${item.color})` }} aria-hidden="true" />
                    </div>
                    <h3 className="font-heading font-semibold text-xl text-navy">{item.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed ml-14">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}