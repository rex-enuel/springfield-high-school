'use client'

import { motion } from 'framer-motion'
import { Microscope, Monitor, BookOpen, Dumbbell, Music, Palette, Utensils, Bus, Wifi, Shield } from 'lucide-react'

const facilities = [
  { icon: Microscope, title: 'Science Laboratories', description: 'Fully equipped Physics, Chemistry, and Biology labs with modern apparatus for hands-on experimentation and research.', category: 'STEM' },
  { icon: Monitor, title: 'ICT Suites', description: 'Three computer labs with latest workstations, high-speed internet, and specialized software for coding, design, and digital literacy.', category: 'Technology' },
  { icon: BookOpen, title: 'Digital Library', description: 'Extensive physical and digital collection with 15,000+ volumes, e-books, academic databases, and quiet study spaces.', category: 'Learning' },
  { icon: Dumbbell, title: 'Sports Complex', description: 'Olympic-size swimming pool, basketball courts, football pitch, athletics track, and multi-purpose indoor hall.', category: 'Sports' },
  { icon: Music, title: 'Creative Arts Studios', description: 'Music rooms with instruments, recording studio, drama theatre, dance studio, and visual arts workshops.', category: 'Arts' },
  { icon: Palette, title: 'Design & Technology', description: 'Workshops for woodwork, metalwork, textiles, and digital fabrication with 3D printers and laser cutters.', category: 'Creative' },
  { icon: Utensils, title: 'Dining Hall', description: 'Modern cafeteria serving nutritious meals with dietary accommodations. Separate junior/senior dining areas.', category: 'Welfare' },
  { icon: Bus, title: 'Transport Fleet', description: 'Air-conditioned buses covering major Calabar routes with GPS tracking and trained drivers for safe daily commute.', category: 'Transport' },
  { icon: Wifi, title: 'Campus WiFi', description: 'High-speed fiber internet across campus with content filtering, supporting blended learning and research.', category: 'Technology' },
  { icon: Shield, title: 'Security Systems', description: '24/7 CCTV, biometric access control, trained security personnel, and emergency response protocols.', category: 'Safety' },
]

export function AboutFacilities() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="facilities-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Campus Life</span>
          <h2 id="facilities-heading" className="section-title">
            World-Class Facilities
          </h2>
        </motion.div>

        <motion.p
          className="text-center text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Our purpose-built campus at 20 Mayne Avenue provides an inspiring environment where every facility
          is designed to support holistic development — academic, creative, physical, and social.
        </motion.p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {facilities.map((facility, index) => (
            <motion.article
              key={facility.title}
              className="card p-6 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-navy/10 text-navy rounded-xl group-hover:bg-navy group-hover:text-white transition-colors duration-300">
                  <facility.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 text-xs font-medium bg-gold/20 text-gold rounded mb-2">{facility.category}</span>
                  <h3 className="font-heading font-semibold text-lg text-navy mb-1">{facility.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{facility.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Virtual Tour CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <a href="/contact" className="btn-secondary inline-flex items-center gap-2">
            Schedule a Campus Tour
          </a>
        </motion.div>
      </div>
    </section>
  )
}