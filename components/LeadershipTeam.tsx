'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, Globe, Shield, Heart, BookOpen, Linkedin } from 'lucide-react'
import { cn } from '@/lib/utils'

const leadership = [
  {
    name: 'Judy Manah Edet',
    role: 'Proprietor & Founder',
    organization: 'Springfield Gate Learning Home Ltd',
    bio: 'Visionary educationist with over 25 years of experience in school leadership and educational consulting. Founded Springfield High School in 2018 with a mission to provide world-class education in Calabar. Holds Masters in Educational Administration and multiple certifications in school leadership.',
    qualifications: ['M.Ed Educational Administration', 'B.Ed English Language', 'Cambridge School Leadership Certified', 'Microsoft Innovative Educator Expert'],
    linkedin: 'https://ng.linkedin.com/in/judy-manah-0a11a4360',
    color: 'gold',
    badge: 'Founder',
  },
  {
    name: 'Mabel Otu',
    role: 'Head of Quality Assurance',
    organization: 'Springfield High School',
    bio: 'Dedicated quality assurance professional with extensive experience in educational standards, accreditation processes, and continuous improvement frameworks. Ensures Springfield maintains the highest standards across both Nigerian and British curricula.',
    qualifications: ['M.Ed Educational Measurement & Evaluation', 'B.Sc Education', 'ISO 9001 Lead Auditor', 'Cambridge Quality Assurance Certified'],
    linkedin: 'https://ng.linkedin.com/in/mabelotu',
    color: 'navy',
    badge: 'Quality Lead',
  },
  {
    name: 'Dr. Adebayo Okafor',
    role: 'Head of School (Secondary)',
    organization: 'Springfield High School',
    bio: 'Experienced secondary school leader with a doctorate in Educational Leadership. Previously served as Deputy Head at a leading British international school in Lagos. Passionate about STEM education and student wellbeing.',
    qualifications: ['PhD Educational Leadership', 'M.Ed Curriculum Studies', 'B.Sc Physics', 'Cambridge International Examiner', 'NPQH (National Professional Qualification for Headship)'],
    linkedin: '#',
    color: 'oxblood',
    badge: 'MIE Certified',
  },
  {
    name: 'Mrs. Funke Adeyemi',
    role: 'Head of Primary',
    organization: 'Springfield High School',
    bio: 'Primary education specialist with 18 years of experience across Nigerian and British curricula. Champion of early literacy, inquiry-based learning, and inclusive education practices.',
    qualifications: ['M.Ed Primary Education', 'B.Ed Early Childhood', 'Cambridge Primary Programme Leader', 'Jolly Phonics Certified Trainer', 'SENDCo Certification'],
    linkedin: '#',
    color: 'navy',
    badge: 'Primary Lead',
  },
  {
    name: 'Mr. Chukwuemeka Nwachukwu',
    role: 'Director of Studies',
    organization: 'Springfield High School',
    bio: 'Curriculum expert overseeing the seamless integration of Nigerian and British programmes. Former Cambridge examiner and WAEC chief examiner. Leads academic strategy and teacher development.',
    qualifications: ['M.Ed Curriculum & Instruction', 'B.Sc Mathematics', 'Cambridge IGCSE Examiner (15 years)', 'WAEC Chief Examiner', 'Assessment for Learning Specialist'],
    linkedin: '#',
    color: 'oxblood',
    badge: 'Curriculum Lead',
  },
  {
    name: 'Mrs. Grace Ekanem',
    role: 'Head of Pastoral Care',
    organization: 'Springfield High School',
    bio: 'Student wellbeing champion with background in counseling psychology. Oversees house system, counseling services, safeguarding, and student leadership development across all year groups.',
    qualifications: ['M.Sc Counseling Psychology', 'B.Ed Guidance & Counseling', 'Certified Child Protection Officer', 'Mental Health First Aid Instructor', 'Duke of Edinburgh Award Coordinator'],
    linkedin: '#',
    color: 'gold',
    badge: 'Pastoral Lead',
  },
]

export function LeadershipTeam() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="team-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Senior Leadership</span>
          <h2 id="team-heading" className="section-title">
            Meet Our Team
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Experienced educators united by a shared vision for excellence in education.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {leadership.map((leader, index) => (
            <motion.article
              key={leader.name}
              className="card p-6 relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Image Placeholder */}
              <div className="relative aspect-square mb-6 overflow-hidden rounded-xl bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-navy/20 via-navy/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <GraduationCap className="w-16 h-16 text-navy/30" aria-hidden="true" />
                </div>
                <div className="absolute top-4 left-4 z-10">
                  <span className={cn(
                    'px-3 py-1 text-xs font-semibold rounded-full border',
                    leader.color === 'gold' && 'bg-gold/10 text-gold border-gold/30',
                    leader.color === 'navy' && 'bg-navy/10 text-navy border-navy/30',
                    leader.color === 'oxblood' && 'bg-oxblood/10 text-oxblood border-oxblood/30'
                  )}>
                    {leader.badge}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-heading font-bold text-xl text-navy mb-1">{leader.name}</h3>
                <p className="text-oxblood font-medium text-sm mb-1">{leader.role}</p>
                <p className="text-gray-500 text-sm">{leader.organization}</p>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-3">{leader.bio}</p>

              {/* Qualifications */}
              <div className="mb-5">
                <h4 className="font-semibold text-sm text-navy mb-3">Qualifications</h4>
                <div className="flex flex-wrap gap-2">
                  {leader.qualifications.slice(0, 3).map((qual, i) => (
                    <motion.span
                      key={qual}
                      className="px-2 py-1 text-xs bg-gray-50 text-gray-700 rounded-full border border-gray-200"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                    >
                      {qual}
                    </motion.span>
                  ))}
                  {leader.qualifications.length > 3 && (
                    <span className="px-2 py-1 text-xs bg-gold/10 text-gold rounded-full border border-gold/30">
                      +{leader.qualifications.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {leader.linkedin && leader.linkedin !== '#' && (
                <a
                  href={leader.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-navy hover:text-oxblood transition-colors font-medium"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  View Profile
                </a>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}