'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Heart, Building2, Shield, Users, Award } from 'lucide-react'
import { cn } from '@/lib/utils'

const features = [
  {
    icon: GraduationCap,
    title: 'Academic Excellence',
    description: 'Rigorous Nigerian and British curriculum preparing students for global opportunities with 100% WAEC/NECO pass rates.',
    color: 'primary',
  },
  {
    icon: Heart,
    title: 'Character Development',
    description: 'Values-based education shaping responsible global citizens through leadership programs, community service, and mentorship.',
    color: 'accent',
  },
  {
    icon: Building2,
    title: 'Modern Facilities',
    description: 'State-of-the-art science labs, ICT suites, library, sports complex, and creative arts studios on our Calabar campus.',
    color: 'secondary',
  },
]

const leadership = [
  {
    name: 'Judy Manah Edet',
    role: 'Proprietor',
    organization: 'Springfield Gate Learning Home Ltd',
    details: 'Founder and visionary behind Springfield High School. Registered proprietor of Springfield Gate Learning Home Ltd (RC 2654183, established 20 Sep 2018).',
    linkedin: 'https://ng.linkedin.com/in/judy-manah-0a11a4360',
  },
  {
    name: 'Mabel Otu',
    role: 'Head of Quality Assurance',
    organization: 'Springfield High School',
    details: 'Ensures academic standards, curriculum delivery, and continuous improvement across all programs.',
    linkedin: 'https://ng.linkedin.com/in/mabelotu',
  },
]

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="about-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">About Us</span>
          <h2 id="about-heading" className="section-title">
            Excellence in Education Since 2018
          </h2>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              className="card p-8 text-center group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <div
                className={cn(
                  'inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-colors duration-300 group-hover:scale-110',
                  feature.color === 'primary' && 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
                  feature.color === 'accent' && 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white',
                  feature.color === 'secondary' && 'bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white'
                )}
                aria-hidden="true"
              >
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.article>
          ))}
        </motion.div>)

        {/* Leadership Section */}
        <motion.div
          className="bg-gray-50 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="section-header mb-10">
            <span className="section-label text-primary">Leadership</span>
            <h3 className="section-title text-primary">Guiding Excellence</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadership.map((leader, index) => (
              <motion.div
                key={leader.name}
                className="card p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-10 h-10 text-primary" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-semibold text-lg text-gray-900">{leader.name}</h4>
                    <p className="text-accent font-medium text-sm mb-1">{leader.role}</p>
                    <p className="text-gray-500 text-sm mb-3">{leader.organization}</p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{leader.details}</p>
                    {leader.linkedin && (
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-primary hover:text-accent transition-colors font-medium"
                      >
                        View Profile
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Company Info */}
            <motion.div
              className="md:col-span-2 p-6 bg-primary/5 border border-primary/20 rounded-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-primary flex-shrink-0" aria-hidden="true" />
                <div>
                  <h4 className="font-heading font-semibold text-primary">Official Registration</h4>
                  <p className="text-gray-600 text-sm">
                    Registered as <strong>Springfield Gate Learning Home Ltd</strong> (RC 2654183, 20 September 2018) with the Corporate Affairs Commission, Nigeria. Status: ACTIVE.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}