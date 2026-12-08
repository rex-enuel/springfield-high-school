'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FileText, Calendar, UserCheck, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Submit Application',
    description: 'Complete our online application form with your child\'s details and required documents.',
    color: 'navy',
  },
  {
    number: '02',
    icon: Calendar,
    title: 'Assessment & Interview',
    description: 'Schedule an entrance assessment and family interview to ensure the right fit.',
    color: 'oxblood',
  },
  {
    number: '03',
    icon: UserCheck,
    title: 'Offer & Enrollment',
    description: 'Receive your offer letter and complete enrollment to join the Springfield community.',
    color: 'gold',
  },
]

const requirements = [
  'Completed application form',
  'Birth certificate',
  'Previous school reports (last 2 years)',
  'Transfer certificate (if applicable)',
  'Passport photographs (4 copies)',
  'Medical fitness certificate',
]

export function AdmissionsPreview() {
  return (
    <section id="admissions" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="admissions-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Admissions</span>
          <h2 id="admissions-heading" className="section-title">
            Join Our Community
          </h2>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              className="card p-8 relative"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className="absolute top-6 right-6 text-4xl font-bold text-gray-100 font-heading">
                {step.number}
              </div>
              <div
                className={cn(
                  'inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6',
                  step.color === 'navy' && 'bg-navy/10 text-navy',
                  step.color === 'oxblood' && 'bg-oxblood/10 text-oxblood',
                  step.color === 'gold' && 'bg-gold/10 text-gold'
                )}
                aria-hidden="true"
              >
                <step.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-navy mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </motion.article>
          ))}
        </motion.div>

        {/* Requirements */}
        <motion.div
          className="card-glow p-8 mb-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="font-heading text-2xl text-navy mb-6 text-center">Required Documents</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {requirements.map((req, index) => (
              <motion.div
                key={req}
                className="flex items-center gap-3 text-gray-700"
                initial={false}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
              >
                <div className="w-5 h-5 flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>{req}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link href="/admissions" className="btn-gold inline-flex items-center gap-2">
            <span>Start Application</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}