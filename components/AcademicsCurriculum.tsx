'use client'

import { motion } from 'framer-motion'
import { BookOpen, Globe, Award, GraduationCap, Target, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const curriculums = [
  {
    id: 'nigerian',
    icon: BookOpen,
    title: 'Nigerian Curriculum',
    subtitle: 'WAEC • NECO • BECE',
    description: 'Our Nigerian curriculum programme follows the Federal Ministry of Education guidelines with enhanced content delivery, specialist teachers, and rigorous assessment. Students are prepared for WAEC, NECO, and BECE examinations with a track record of 100% pass rates.',
    features: [
      'Core subjects: English, Mathematics, Sciences, Social Studies',
      'Electives: Further Mathematics, Technical Drawing, Economics, Commerce',
      'Continuous assessment and mock examinations',
      'Dedicated WAEC/NECO preparation classes in Year 12',
      'Career guidance and university placement support',
    ],
    outcomes: 'Consistent 100% pass rate with 85%+ achieving 5 credits including English & Mathematics',
    color: 'navy',
    iconBg: 'bg-navy/10 text-navy',
  },
  {
    id: 'british',
    icon: Globe,
    title: 'British Curriculum',
    subtitle: 'Cambridge IGCSE • A-Levels',
    description: 'As a Cambridge International School, we offer the globally recognized IGCSE and A-Level programmes. Our students benefit from international standards, critical thinking development, and seamless transition to universities worldwide.',
    features: [
      'IGCSE (Years 10-11): 8-10 subjects including core + electives',
      'A-Levels (Years 12-13): 3-4 specialist subjects for university prep',
      'Cambridge Primary & Lower Secondary checkpoint assessments',
      'Specialist teachers with Cambridge certification',
      'Access to Cambridge resources and past papers',
    ],
    outcomes: '78% A*-A grades at IGCSE; 95%+ university placement rate globally',
    color: 'oxblood',
    iconBg: 'bg-oxblood/10 text-oxblood',
  },
  {
    id: 'integrated',
    icon: GraduationCap,
    title: 'Integrated Pathway',
    subtitle: 'Dual Qualification',
    description: 'Our signature programme allows students to pursue both curricula simultaneously. This unique approach maximizes university options — students graduate with both WAEC/NECO certificates and Cambridge qualifications.',
    features: [
      'Shared core content reduces duplication',
      'Flexible subject choices across both systems',
      'Unified timetable with specialist teachers',
      'Double the university pathways',
      'Cost-effective compared to separate programmes',
    ],
    outcomes: 'Graduates hold dual qualifications accepted by Nigerian and international universities',
    color: 'gold',
    iconBg: 'bg-gold/10 text-gold',
  },
]

export function AcademicsCurriculum() {
  return (
    <section id="curriculum" className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="curriculum-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Curriculum</span>
          <h2 id="curriculum-heading" className="section-title">
            Dual Curriculum Excellence
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Choose one pathway or combine both — our flexible approach ensures every student
            finds their route to success.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {curriculums.map((curr, index) => (
            <motion.article
              key={curr.id}
              className="card p-8 relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 mb-6">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 ${curr.iconBg}`}>
                  <curr.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-2xl text-navy mb-1">{curr.title}</h3>
                <p className="text-gold font-medium text-sm">{curr.subtitle}</p>
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">{curr.description}</p>

              <div className="mb-6">
                <h4 className="font-semibold text-navy mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {curr.features.map((feature, i) => (
                    <motion.li
                      key={feature}
                      className="flex items-start gap-2 text-gray-700 text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                    >
                      <svg className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-gray-100 bg-curr-color/5 rounded-lg p-4"
                style={{ '--curr-color': `var(--${curr.color})` }}>
                <p className="text-sm font-medium" style={{ color: `var(--${curr.color})` }}>
                  <strong>Outcome:</strong> {curr.outcomes}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Year Group Overview */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-heading text-2xl text-center text-navy mb-10">Programme by Year Group</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="px-6 py-4 font-semibold">Year Group</th>
                  <th className="px-6 py-4 font-semibold">Age</th>
                  <th className="px-6 py-4 font-semibold">Nigerian Curriculum</th>
                  <th className="px-6 py-4 font-semibold">British Curriculum</th>
                  <th className="px-6 py-4 font-semibold">Key Milestones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { year: 'Nursery 1-2', age: '3-4', nigeria: 'Early Years Foundation', british: 'Cambridge Early Years', milestone: 'Play-based learning' },
                  { year: 'Primary 1-6', age: '5-10', nigeria: 'Primary Curriculum', british: 'Cambridge Primary', milestone: 'Checkpoint at Year 6' },
                  { year: 'JSS 1-3', age: '11-13', nigeria: 'Junior Secondary', british: 'Cambridge Lower Secondary', milestone: 'BECE & Checkpoint Year 9' },
                  { year: 'SSS 1-2', age: '14-15', nigeria: 'Senior Secondary (WAEC/NECO)', british: 'IGCSE Years 10-11', milestone: 'IGCSE Exams Year 11' },
                  { year: 'SSS 3 / Year 12', age: '16', nigeria: 'WAEC/NECO Final Year', british: 'A-Level Year 12', milestone: 'WAEC/NECO & AS Levels' },
                  { year: 'Year 13', age: '17', nigeria: '—', british: 'A-Level Year 13', milestone: 'A-Level Final Exams' },
                ].map((row, index) => (
                  <motion.tr
                    key={row.year}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                  >
                    <td className="px-6 py-4 font-semibold text-navy">{row.year}</td>
                    <td className="px-6 py-4 text-gray-700">{row.age}</td>
                    <td className="px-6 py-4 text-gray-700">{row.nigeria}</td>
                    <td className="px-6 py-4 text-gray-700">{row.british}</td>
                    <td className="px-6 py-4 text-gray-600">{row.milestone}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}