'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { GraduationCap, Shield, Users, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const leadership = [
  {
    name: 'Judy Manah Edet',
    role: 'Proprietor',
    organization: 'Springfield Gate Learning Home Ltd',
    badge: 'Founder',
    badgeColor: 'gold',
    linkedin: 'https://ng.linkedin.com/in/judy-manah-0a11a4360',
  },
  {
    name: 'Mabel Otu',
    role: 'Head of Quality Assurance',
    organization: 'Springfield High School',
    badge: 'Quality Lead',
    badgeColor: 'navy',
    linkedin: 'https://ng.linkedin.com/in/mabelotu',
  },
  {
    name: 'Head of School',
    role: 'Head of School',
    organization: 'Springfield High School',
    badge: 'MIE Certified',
    badgeColor: 'oxblood',
    linkedin: '#',
  },
]

const getBadgeColor = (color: string) => {
  switch (color) {
    case 'gold': return 'bg-gold/10 text-gold border-gold/30'
    case 'navy': return 'bg-navy/10 text-navy border-navy/30'
    case 'oxblood': return 'bg-oxblood/10 text-oxblood border-oxblood/30'
    default: return 'bg-gray/10 text-gray border-gray/30'
  }
}

export function LeadershipPreview() {
  return (
    <section id="leadership" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="leadership-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={false}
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
          className="text-center text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Meet the dedicated leaders shaping the future of education at Springfield High School.
        </motion.p>

        {/* Leadership Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {leadership.map((leader, index) => (
            <motion.article
              key={leader.name}
              className="card p-6 group relative overflow-hidden"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              {/* Image Placeholder */}
              <div className="relative aspect-square mb-6 overflow-hidden rounded-xl bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-navy/20 via-navy/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <GraduationCap className="w-16 h-16 text-navy/30" aria-hidden="true" />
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
                <h3 className="font-heading font-bold text-xl text-navy mb-1">{leader.name}</h3>
                <p className="text-oxblood font-medium text-sm mb-1">{leader.role}</p>
                <p className="text-gray-500 text-sm mb-4">{leader.organization}</p>

                {leader.linkedin && leader.linkedin !== '#' && (
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-navy hover:text-oxblood transition-colors font-medium"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    View Profile
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA to full Leadership page */}
        <motion.div
          className="text-center"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link href="/leadership" className="btn-secondary inline-flex items-center gap-2">
            Meet Our Full Leadership Team
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}