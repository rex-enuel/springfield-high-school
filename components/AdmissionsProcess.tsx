'use client'

import { motion } from 'framer-motion'
import { FileText, Calendar, UserCheck, ClipboardList, Handshake, GraduationCap } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Online Application',
    description: 'Complete the online application form via our portal. Provide your child\'s personal details, academic history, and upload required documents.',
    details: [
      'Create parent/guardian account',
      'Fill child\'s information',
      'Upload documents (see requirements)',
      'Pay application fee (₦15,000)',
      'Submit and receive confirmation',
    ],
    color: 'navy',
  },
  {
    number: '02',
    icon: Calendar,
    title: 'Entrance Assessment',
    description: 'Schedule and sit for our age-appropriate entrance assessment covering English, Mathematics, and General Knowledge.',
    details: [
      'Choose assessment date (multiple options)',
      'Assessment duration: 2-3 hours',
      'Covers: English, Math, Reasoning',
      'Results within 5 working days',
      'Re-sit option available if needed',
    ],
    color: 'oxblood',
  },
  {
    number: '03',
    icon: UserCheck,
    title: 'Family Interview',
    description: 'A friendly conversation with our admissions team to understand your child\'s interests, strengths, and family expectations.',
    details: [
      '30-minute virtual or in-person session',
      'Both parents/guardians encouraged to attend',
      'Discuss aspirations and school fit',
      'Tour of facilities (if on campus)',
      'Meet potential form tutor',
    ],
    color: 'gold',
  },
  {
    number: '04',
    icon: ClipboardList,
    title: 'Offer Letter',
    description: 'Successful candidates receive a formal offer letter with enrollment details, fee structure, and acceptance deadline.',
    details: [
      'Sent via email and parent portal',
      'Includes fee breakdown and payment plan',
      'Acceptance deadline: 14 days',
      'Scholarship notification (if applicable)',
      'Welcome pack with next steps',
    ],
    color: 'navy',
  },
  {
    number: '05',
    icon: Handshake,
    title: 'Acceptance & Enrollment',
    description: 'Confirm your child\'s place by paying the acceptance fee and completing enrollment formalities.',
    details: [
      'Pay acceptance fee (₦50,000)',
      'Submit medical forms',
      'Uniform and book list provided',
      'Orientation date assigned',
      'House and form allocation',
    ],
    color: 'oxblood',
  },
  {
    number: '06',
    icon: GraduationCap,
    title: 'Orientation & Start',
    description: 'Welcome to Springfield! New students attend orientation before the academic year begins.',
    details: [
      'New student orientation week',
      'Parent orientation session',
      'Buddy system for smooth transition',
      'Baseline assessments',
      'First day of term celebration',
    ],
    color: 'gold',
  },
]

export function AdmissionsProcess() {
  return (
    <section id="process" className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="process-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Admissions Process</span>
          <h2 id="process-heading" className="section-title">
            Your Path to Springfield
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            We\'ve designed a transparent, supportive process that helps us get to know your child
            while giving you confidence in your decision.
          </p>
        </motion.div>

        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              className="card p-6 md:p-8 relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="flex flex-col md:flex-row md:items-start gap-6 relative z-10">
                {/* Step Number & Icon */}
                <div className="flex flex-col items-center md:items-start flex-shrink-0">
                  <div className="text-4xl md:text-5xl font-bold font-heading text-gray-100">{step.number}</div>
                  <div
                    className={cn(
                      'mt-3 inline-flex items-center justify-center w-14 h-14 rounded-2xl',
                      step.color === 'navy' && 'bg-navy/10 text-navy',
                      step.color === 'oxblood' && 'bg-oxblood/10 text-oxblood',
                      step.color === 'gold' && 'bg-gold/10 text-gold'
                    )}
                  >
                    <step.icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-2xl text-navy mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-5">{step.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {step.details.map((detail, i) => (
                      <motion.div
                        key={detail}
                        className="flex items-start gap-3 text-gray-700"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                      >
                        <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                          <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-sm">{detail}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Key Dates */}
        <motion.div
          className="mt-16 card-glow p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="font-heading text-2xl text-center text-navy mb-8">Important Dates 2025/2026</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { date: 'Jan 15, 2025', event: 'Applications Open', color: 'navy' },
              { date: 'Mar 31, 2025', event: 'Early Bird Deadline', color: 'gold' },
              { date: 'Apr 15 - Jun 30', event: 'Assessment Period', color: 'oxblood' },
              { date: 'Jul 15, 2025', event: 'Final Deadline', color: 'navy' },
              { date: 'Aug 15, 2025', event: 'Offers Sent', color: 'oxblood' },
              { date: 'Sep 1, 2025', event: 'Acceptance Deadline', color: 'gold' },
              { date: 'Sep 15, 2025', event: 'Orientation Week', color: 'navy' },
              { date: 'Sep 22, 2025', event: 'First Day of Term', color: 'oxblood' },
            ].map((item, index) => (
              <motion.div
                key={item.event}
                className="text-center p-4 bg-gray-50 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
              >
                <div className="text-sm font-semibold text-gray-500 mb-1">{item.date}</div>
                <div className="font-heading font-semibold text-lg" style={{ color: `var(--${item.color})` }}>{item.event}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}