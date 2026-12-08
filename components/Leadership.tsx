'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Shield, Award, Users, Linkedin, GraduationCap as GradCap } from 'lucide-react'
import { cn } from '@/lib/utils'

const leadership = [
  {
    name: 'Judy Manah Edet',
    role: 'Proprietor',
    organization: 'Springfield Gate Learning Home Ltd',
    details: 'Founder and visionary behind Springfield High School. Registered proprietor of Springfield Gate Learning Home Ltd (RC 2654183, established 20 Sep 2018). Committed to providing world-class education in Calabar.',
    linkedin: 'https://ng.linkedin.com/in/judy-manah-0a11a4360',
    badge: 'Founder',
    badgeColor: 'gold',
    image: '/leadership/judy-manah.jpg',
  },
  {
    name: 'Mabel Otu',
    role: 'Head of Quality Assurance',
    organization: 'Springfield High School',
    details: 'Ensures academic standards, curriculum delivery, and continuous improvement across all programs. Leads teacher development and student outcome monitoring.',
    linkedin: 'https://ng.linkedin.com/in/mabelotu',
    badge: 'Quality Lead',
    badgeColor: 'primary',
    image: '/leadership/mabel-otu.jpg',
  },
  {
    name: 'Head of School',
    role: 'Head of School',
    organization: 'Springfield High School',
    details: 'Provides strategic leadership for the school\'s academic and pastoral programs. Microsoft Innovative Educator (MIE) certified. Oversees daily operations and long-term vision.',
    linkedin: '#',
    badge: 'MIE Certified',
    badgeColor: 'accent',
    image: '/leadership/head-of-school.jpg',
  },
]

const getBadgeColor = (color: string) => {
  switch (color) {
    case 'gold': return 'bg-gold/10 text-gold border-gold/30'
    case 'primary': return 'bg-primary/10 text-primary border-primary/30'
    case 'accent': return 'bg-accent/10 text-accent border-accent/30'
    default: return 'bg-gray/10 text-gray border-gray/30'
  }
}

export function Leadership() {
  return (
    <section id="leadership" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="leadership-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Leadership</span>
          <h2 id="leadership-heading" className="section-title">
            Guiding Excellence
          </h2>
        </motion.div>

        <motion.p
          className="text-center text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Meet the dedicated leaders shaping the future of education at Springfield High School.
        </motion.p>

        {/* Leadership Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {leadership.map((leader, index) => (
            <motion.article
              key={leader.name}
              className="card p-6 group relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              {/* Image Placeholder */}
              <div className="relative aspect-square mb-6 overflow-hidden rounded-xl bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <GraduationCap className="w-16 h-16 text-primary/30" aria-hidden="true" />
                </div>
                {/* Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className={cn(
                    'px-3 py-1 text-xs font-semibold rounded-full border',
                    getBadgeColor(leader.badgeColor)
                  )}>
                    {leader.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-1">{leader.name}</h3>
                <p className="text-accent font-medium text-sm mb-1">{leader.role}</p>
                <p className="text-gray-500 text-sm mb-4">{leader.organization}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{leader.details}</p>

                {leader.linkedin && leader.linkedin !== '#' && (
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary hover:text-accent transition-colors font-medium"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                    View LinkedIn
                  </a>
                )}
              </div>

              {/* Hover Reveal */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white/90 to-transparent p-6 pb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">Academic Excellence</span>
                  <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">Student Welfare</span>
                  <span className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full">Innovation</span>
                  <span className="px-2 py-1 bg-gold/10 text-gold text-xs rounded-full">Community</span>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>

        {/* Company Info */}
        <motion.div
          className="mt-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="card p-8 md:p-12 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-primary mb-2">Official Registration</h3>
                <p className="text-gray-600">
                  Springfield High School operates under <strong>Springfield Gate Learning Home Ltd</strong>,
                  registered with the Corporate Affairs Commission, Nigeria.
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
                    <span><strong>RC Number:</strong> 2654183</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
                    <span><strong>Date:</strong> 20 September 2018</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
                    <span><strong>Status:</strong> ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}