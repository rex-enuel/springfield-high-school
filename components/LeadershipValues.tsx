'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Heart, Shield, Users, Globe, Target, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const values = [
  {
    icon: GraduationCap,
    title: 'Academic Excellence',
    description: 'We set the highest standards for teaching and learning, ensuring every student achieves their full intellectual potential.',
    action: 'Rigorous curriculum, expert teachers, personalized support',
  },
  {
    icon: Heart,
    title: 'Student-Centred Care',
    description: 'Every decision starts with: "What is best for our students?" Their wellbeing, safety, and growth guide our leadership.',
    action: '1:12 ratio, counseling, house system, safeguarding',
  },
  {
    icon: Shield,
    title: 'Integrity & Ethics',
    description: 'We model the values we teach — honesty, accountability, and moral courage in every interaction and decision.',
    action: 'Transparent policies, ethical leadership training, zero tolerance for corruption',
  },
  {
    icon: Users,
    title: 'Community & Belonging',
    description: 'We build an inclusive community where every student, family, and staff member feels valued, respected, and connected.',
    action: 'PTA partnership, alumni network, community service, cultural celebrations',
  },
  {
    icon: Globe,
    title: 'Global Citizenship',
    description: 'We prepare students to thrive in an interconnected world with cultural awareness, social responsibility, and international mindedness.',
    action: 'Dual curriculum, exchange programmes, Model UN, global partnerships',
  },
  {
    icon: Target,
    title: 'Purposeful Innovation',
    description: 'We embrace change that serves our mission — adopting new pedagogies, technologies, and approaches that enhance learning.',
    action: 'STEM programmes, digital learning, research-informed practice, continuous PD',
  },
]

const testimonials = [
  {
    name: 'Prof. Emeka Nwosu',
    role: 'Chair, Board of Governors',
    quote: 'The leadership team\'s commitment to both academic rigour and character formation is exceptional. They don\'t just educate minds; they shape futures.',
    avatar: 'EN',
  },
  {
    name: 'Mrs. Ngozi Adeleke',
    role: 'PTA Vice President',
    quote: 'As a parent, I\'ve seen how the leadership listens, responds, and genuinely cares. My children have thrived here for 6 years.',
    avatar: 'NA',
  },
  {
    name: 'David O. (Head Boy 2024)',
    role: 'Student Leader',
    quote: 'Being part of the Student Council taught me real leadership. The teachers trust us with responsibility and guide us to make a difference.',
    avatar: 'DO',
  },
]

export function LeadershipValues() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="values-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Leadership in Action</span>
          <h2 id="values-heading" className="section-title">
            Values That Guide Us
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {values.map((value, index) => (
            <motion.article
              key={value.title}
              className="card p-6 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-navy/10 text-navy rounded-xl mb-5 group-hover:bg-navy group-hover:text-white transition-colors duration-300">
                <value.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-navy mb-3">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{value.description}</p>
              <div className="pt-4 border-t border-gray-100">
                <p className="text-sm text-gold font-medium flex items-center gap-1">
                  <Star className="w-4 h-4" aria-hidden="true" />
                  In Practice: {value.action}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="font-heading text-2xl text-center text-navy mb-10">Voices from Our Community</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.article
                key={testimonial.name}
                className="card p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 flex-shrink-0 rounded-full bg-gold/20 text-gold flex items-center justify-center font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-navy">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">"{testimonial.quote}"</p>
                <div className="flex items-center gap-1 text-gold">
                  <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                  <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                  <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                  <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                  <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}