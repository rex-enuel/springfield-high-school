'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'What is the application fee and is it refundable?',
    answer: 'The application fee is ₦15,000 and is non-refundable. It covers the cost of processing your application, scheduling assessments, and administrative expenses.',
  },
  {
    question: 'Can my child join mid-year?',
    answer: 'Mid-year admissions are considered on a case-by-case basis, subject to availability and successful assessment. We recommend applying for the standard September intake for the best transition experience.',
  },
  {
    question: 'Do you offer scholarships or financial aid?',
    answer: 'Yes, we offer merit-based scholarships for academic excellence, sports, and arts (up to 50% tuition). Need-based bursaries are also available for qualifying families. Applications for scholarships close March 31st each year.',
  },
  {
    question: 'What curriculum do you follow?',
    answer: 'We offer a unique dual curriculum: the Nigerian curriculum (WAEC/NECO/BECE) and the British curriculum (Cambridge IGCSE and A-Levels). Students can pursue both pathways simultaneously.',
  },
  {
    question: 'Is boarding available?',
    answer: 'Currently, we are a day school only. We provide a comprehensive transport service covering major routes in Calabar with GPS-tracked, air-conditioned buses and trained drivers.',
  },
  {
    question: 'What are the class sizes?',
    answer: 'We maintain a 1:12 teacher-student ratio across all levels. Maximum class size is 24 students, with smaller groups for practical subjects and sixth form tutorials.',
  },
  {
    question: 'How do you support students with additional needs?',
    answer: 'Our Learning Support Department provides individualized education plans, in-class support, and specialist interventions for students with mild to moderate learning differences. We assess each case during admissions to ensure we can provide appropriate support.',
  },
  {
    question: 'What extracurricular activities are offered?',
    answer: 'Over 30 clubs and societies including robotics, debate, music, drama, sports teams, Model UN, coding, entrepreneurship, and community service. All students participate in at least two activities per term.',
  },
  {
    question: 'How do you communicate with parents?',
    answer: 'We use a parent portal for real-time updates on attendance, grades, and announcements. Termly reports, parent-teacher conferences, weekly newsletters, and a dedicated parent liaison officer ensure consistent communication.',
  },
  {
    question: 'What is your university placement record?',
    answer: '95%+ of our graduates gain admission to their first-choice university. Recent placements include University of Lagos, Covenant University, University of Birmingham, University of Toronto, and Howard University.',
  },
]

export function AdmissionsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="faq-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">FAQs</span>
          <h2 id="faq-heading" className="section-title">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Quick answers to common questions. Can\'t find what you\'re looking for?
            <a href="/contact" className="text-oxblood hover:underline ml-2 font-medium">Contact us</a>
          </p>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="space-y-4" role="list">
            {faqs.map((faq, index) => (
              <motion.article
                key={faq.question}
                className="card overflow-hidden"
                role="listitem"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <HelpCircle className="w-5 h-5 text-gold flex-shrink-0" aria-hidden="true" />
                    <span className="font-semibold text-navy text-lg">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-gray-500 flex-shrink-0 transition-transform duration-200',
                      openIndex === index && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                <motion.div
                  id={`faq-answer-${index}`}
                  role="region"
                  className="px-6 pb-5 border-t border-gray-100"
                  initial={false}
                  animate={{ height: openIndex === index ? 'auto' : 0, opacity: openIndex === index ? 1 : 0, paddingTop: openIndex === index ? '0.5rem' : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          className="text-center mt-16 card-glow p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-heading text-2xl text-navy mb-4">Still Have Questions?</h3>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Our admissions team is here to help. Schedule a call, visit our campus, or send us a message.
          </p>
          <a href="/contact" className="btn-secondary inline-flex items-center gap-2">
            Contact Admissions
          </a>
        </motion.div>
      </div>
    </section>
  )
}