'use client'

import { motion } from 'framer-motion'
import { Users, Shield, BookOpen, Award, Target, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

const governance = [
  {
    icon: Users,
    title: 'Board of Governors',
    description: 'Distinguished professionals from education, business, and community sectors providing strategic oversight and governance.',
    members: [
      'Prof. Emeka Nwosu (Chair) - Former VC, University of Calabar',
      'Dr. (Mrs.) Ada Okonkwo - Education Consultant',
      'Mr. Tony Elumelu - Business Leader & Philanthropist',
      'Barr. Grace Ekpo - Legal Practitioner',
      'Engr. David Akpan - Engineering & Infrastructure',
      'Mrs. Judy Manah Edet - Proprietor (Ex-officio)',
    ],
    color: 'navy',
  },
  {
    icon: Shield,
    title: 'Academic Advisory Council',
    description: 'Subject matter experts ensuring curriculum relevance, academic rigour, and alignment with international standards.',
    members: [
      'Prof. James Okafor - Mathematics Education',
      'Dr. Fatima Bello - Science Curriculum',
      'Prof. Chinwe Ude - Language & Literature',
      'Dr. Peter Adebayo - Assessment & Evaluation',
      'Prof. Amina Yusuf - Educational Technology',
    ],
    color: 'oxblood',
  },
  {
    icon: BookOpen,
    title: 'Parent-Teacher Association (PTA)',
    description: 'Active partnership between parents and teachers supporting student welfare, events, and school development projects.',
    members: [
      'Mr. Chukwuemeka Okafor - PTA President',
      'Mrs. Ngozi Adeleke - Vice President',
      'Mr. Ibrahim Musa - Secretary',
      'Mrs. Blessing Okon - Treasurer',
      'Class Representatives (Years 1-13)',
    ],
    color: 'gold',
  },
  {
    icon: Award,
    title: 'Student Leadership Council',
    description: 'Elected student representatives developing leadership skills and contributing to school life and decision-making.',
    members: [
      'Head Boy & Head Girl (Year 13)',
      'Deputy Head Boy & Girl',
      'House Captains (4 Houses)',
      'Prefects (Academic, Sports, Arts, Welfare)',
      'Student Council Representatives (All Years)',
    ],
    color: 'navy',
  },
]

export function LeadershipGovernance() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="governance-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Governance Structure</span>
          <h2 id="governance-heading" className="section-title">
            Shared Leadership
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            A collaborative governance model ensuring accountability, transparency,
            and stakeholder voice in shaping our school's future.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {governance.map((body, index) => (
            <motion.article
              key={body.title}
              className="card p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div
                className={cn(
                  'inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5',
                  body.color === 'navy' && 'bg-navy/10 text-navy',
                  body.color === 'oxblood' && 'bg-oxblood/10 text-oxblood',
                  body.color === 'gold' && 'bg-gold/10 text-gold'
                )}
                aria-hidden="true"
              >
                <body.icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-navy mb-3">{body.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-5">{body.description}</p>
              <div className="space-y-2">
                {body.members.map((member, i) => (
                  <motion.div
                    key={member}
                    className="flex items-start gap-2 text-sm text-gray-700"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  >
                    <div className="w-4 h-4 flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span>{member}</span>
                  </motion.div>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Leadership Philosophy */}
        <motion.div
          className="mt-16 card-glow p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-heading text-2xl md:text-3xl text-navy mb-6">
                Our Leadership Philosophy
              </h3>
              <div className="space-y-4">
                {[
                  { icon: Target, title: 'Servant Leadership', desc: 'Leaders serve first — supporting teachers, students, and families to thrive.' },
                  { icon: Heart, title: 'Collaborative Decision-Making', desc: 'Major decisions involve consultation with staff, parents, and students.' },
                  { icon: Shield, title: 'Accountability & Transparency', desc: 'Open communication, published policies, and regular stakeholder reporting.' },
                  { icon: Award, title: 'Continuous Improvement', desc: 'Regular self-evaluation, external reviews, and evidence-based development.' },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    className="flex items-start gap-4 p-4 bg-white/50 rounded-xl"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  >
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-navy/10 text-navy rounded-xl">
                      <item.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy mb-1">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-navy via-oxblood to-navy rounded-2xl p-8 flex items-center justify-center text-center">
                <blockquote className="text-white/90 text-xl md:text-2xl font-medium leading-relaxed max-w-md mx-auto">
                  "Leadership is not about being in charge. It is about taking care of those in your charge."
                </blockquote>
                <cite className="block text-gold mt-6 font-semibold">— Simon Sinek, adopted as our guiding principle</cite>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}