'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, CheckCircle, FileText, UserCheck, Calendar, Download } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Online Application',
    description: 'Complete our secure online application form with your child\'s details and upload required documents.',
  },
  {
    number: '02',
    icon: Calendar,
    title: 'Assessment',
    description: 'Schedule an age-appropriate entrance assessment covering Mathematics, English, and General Knowledge.',
  },
  {
    number: '03',
    icon: UserCheck,
    title: 'Interview',
    description: 'Attend a family interview with our admissions team to discuss your child\'s potential and aspirations.',
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Enrollment',
    description: 'Receive your offer letter, complete enrollment formalities, and join the Springfield family.',
  },
]

const requirements = [
  {
    title: 'Age Requirements',
    items: [
      'JS1: Must be 10 years old by September 1st',
      'JS2: Must be 11 years old by September 1st',
      'JS3: Must be 12 years old by September 1st',
      'SS1: Must be 13 years old by September 1st',
    ],
  },
  {
    title: 'Required Documents',
    items: [
      'Birth certificate',
      'Previous school reports (last 2 years)',
      'Transfer certificate',
      'Medical fitness certificate',
      'Passport photographs (4 copies)',
      'Immunization records',
    ],
  },
  {
    title: 'Assessment Details',
    items: [
      'Duration: 2 hours',
      'Subjects: Mathematics, English, General Knowledge',
      'Date: Scheduled within 2 weeks of application',
      'Venue: School campus or designated center',
    ],
  },
]

export function Admissions() {
  return (
    <section id="admissions" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="admissions-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Admissions Open</span>
          <h2 id="admissions-heading" className="section-title">
            Join the Springfield Family
          </h2>
        </motion.div>

        <motion.p
          className="text-center text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Applications for the 2025/2026 academic year are now open. Give your child the foundation they deserve at 20 Mayne Avenue, Calabar.
        </motion.p>

        {/* Admission Process Steps */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="font-heading font-semibold text-2xl text-center text-primary mb-12">Our Admission Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.article
                key={step.title}
                className="relative card p-6 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-heading font-bold text-xl">
                  {step.number}
                </div>
                <div className="pt-8 text-center">
                  <div
                    className={cn(
                      'inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 transition-colors duration-300 group-hover:scale-110',
                      index === 0 && 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
                      index === 1 && 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white',
                      index === 2 && 'bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white',
                      index === 3 && 'bg-gold/10 text-gold group-hover:bg-gold group-hover:text-white'
                    )}
                    aria-hidden="true"
                  >
                    <step.icon className="w-7 h-7" />
                  </div>
                  <h4 className="font-heading font-semibold text-lg text-gray-900 mb-2">{step.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link href="#admissions" className="group btn-primary text-lg px-10 py-4 gap-2">
            Apply Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
          </Link>
          <Link href="#" className="btn-secondary text-lg px-10 py-4 gap-2">
            <Download className="w-5 h-5" aria-hidden="true" />
            Download Prospectus
          </Link>
        </motion.div>

        {/* Requirements Accordion */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="font-heading font-semibold text-2xl text-center text-primary mb-8">Admission Requirements</h3>
          <div className="space-y-4">
            {requirements.map((req, index) => (
              <RequirementsAccordion key={req.title} title={req.title} items={req.items} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function RequirementsAccordion({ title, items, index }: { title: string; items: string[]; index: number }) {
  const [isOpen, setIsOpen] = useState(index === 0)

  return (
    <motion.div className="card overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        aria-expanded={isOpen}
      >
        <span className="font-heading font-semibold text-gray-900">{title}</span>
        <motion.span
          className="text-primary"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.span>
      </button>
      <motion.ul
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0, paddingTop: isOpen ? '0.5rem' : 0, paddingBottom: isOpen ? '1rem' : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden px-6 text-gray-600 text-sm divide-y divide-gray-100"
      >
        {items.map((item, i) => (
          <motion.li
            key={i}
            className="py-2 flex items-start gap-2"
            initial={{ opacity: 0, x: -10 }}
            animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
            transition={{ duration: 0.2, delay: i * 0.05 }}
          >
            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  )
}

// Need to import useState
import { useState } from 'react'