'use client'

import { motion } from 'framer-motion'
import { FileText, User, Award, Shield, Heart, Globe, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const requirements = [
  {
    category: 'Essential Documents',
    icon: FileText,
    color: 'navy',
    items: [
      { label: 'Completed application form', required: true },
      { label: 'Birth certificate (original + copy)', required: true },
      { label: 'Previous school reports (last 2 years)', required: true },
      { label: 'Transfer certificate (if applicable)', required: true },
      { label: 'Passport photographs (4 copies, white background)', required: true },
      { label: 'Medical fitness certificate', required: true },
      { label: 'Immunization records', required: false },
    ],
  },
  {
    category: 'Identification',
    icon: User,
    color: 'oxblood',
    items: [
      { label: 'Parent/guardian valid ID (National ID, Driver\'s License, or International Passport)', required: true },
      { label: 'Proof of address (utility bill within 3 months)', required: true },
      { label: 'Child\'s international passport (for international students)', required: false },
    ],
  },
  {
    category: 'Academic Records',
    icon: Award,
    color: 'gold',
    items: [
      { label: 'Most recent terminal reports', required: true },
      { label: 'Standardized test scores (if available)', required: false },
      { label: 'Recommendation letter from current school', required: true },
      { label: 'Portfolio of achievements (certificates, awards)', required: false },
    ],
  },
]

const entryRequirements = [
  {
    level: 'Nursery (Ages 3-4)',
    age: 'Must be 3 by September 1st',
    assessment: 'Play-based observation',
    focus: 'Social skills, language development, motor skills',
  },
  {
    level: 'Primary (Ages 5-10)',
    age: 'Must be 5 by September 1st for Year 1',
    assessment: 'English, Mathematics, Reasoning',
    focus: 'Literacy, numeracy, cognitive abilities',
  },
  {
    level: 'Junior Secondary (Ages 11-13)',
    age: 'Must be 11 by September 1st for Year 7',
    assessment: 'English, Mathematics, Science, Reasoning',
    focus: 'Core subject proficiency, critical thinking',
  },
  {
    level: 'Senior Secondary (Ages 14-16)',
    age: 'Must be 14 by September 1st for Year 10',
    assessment: 'English, Mathematics, Science + chosen subjects',
    focus: 'IGCSE readiness, subject aptitude',
  },
  {
    level: 'Sixth Form (Ages 16-18)',
    age: 'Must be 16 by September 1st for Year 12',
    assessment: 'IGCSE results (min 5 A*-C), interview',
    focus: 'A-Level subject choices, university aspirations',
  },
]

export function AdmissionsRequirements() {
  return (
    <section id="requirements" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="requirements-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Requirements</span>
          <h2 id="requirements-heading" className="section-title">
            What You'll Need
          </h2>
        </motion.div>

        {/* Document Requirements */}
        <motion.div
          className="space-y-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {requirements.map((req, index) => (
            <motion.article
              key={req.category}
              className="card p-6 md:p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={cn(
                    'inline-flex items-center justify-center w-12 h-12 rounded-xl',
                    req.color === 'navy' && 'bg-navy/10 text-navy',
                    req.color === 'oxblood' && 'bg-oxblood/10 text-oxblood',
                    req.color === 'gold' && 'bg-gold/10 text-gold'
                  )}
                >
                  <req.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-2xl text-navy">{req.category}</h3>
              </div>

              <div className="space-y-3">
                {req.items.map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="flex items-center gap-3 text-gray-700"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  >
                    <div className="w-6 h-6 flex-shrink-0">
                      <svg className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>{item.label}</span>
                    {item.required && (
                      <span className="ml-auto px-2 py-0.5 text-xs font-semibold bg-oxblood/10 text-oxblood rounded">Required</span>
                    )}
                    {!item.required && (
                      <span className="ml-auto px-2 py-0.5 text-xs font-semibold bg-gray-100 text-gray-500 rounded">Optional</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Entry Requirements by Level */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-heading text-2xl md:text-3xl text-center text-navy mb-10">
            Entry Requirements by Level
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="px-6 py-4 font-semibold">Entry Level</th>
                  <th className="px-6 py-4 font-semibold">Age Requirement</th>
                  <th className="px-6 py-4 font-semibold">Assessment</th>
                  <th className="px-6 py-4 font-semibold">Focus Areas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {entryRequirements.map((req, index) => (
                  <motion.tr
                    key={req.level}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                  >
                    <td className="px-6 py-4 font-semibold text-navy">{req.level}</td>
                    <td className="px-6 py-4 text-gray-700">{req.age}</td>
                    <td className="px-6 py-4 text-gray-700">{req.assessment}</td>
                    <td className="px-6 py-4 text-gray-600">{req.focus}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16 card-glow p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="font-heading text-2xl text-navy mb-4">Ready to Apply?</h3>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Download our complete admissions brochure or start your online application today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#apply" className="btn-gold inline-flex items-center gap-2">
              <span>Start Application</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <a href="/admissions-brochure.pdf" className="btn-secondary inline-flex items-center gap-2" download>
              Download Brochure
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}