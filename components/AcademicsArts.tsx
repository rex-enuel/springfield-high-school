'use client'

import { motion } from 'framer-motion'
import { Music, Palette, Drama, Image, Film, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

const artsProgrammes = [
  {
    icon: Music,
    title: 'Music',
    description: 'Comprehensive music education including instrumental instruction, vocal training, music theory, and ensemble performance.',
    highlights: ['Orchestra & Band', 'Choir', 'Music Theory (ABRSM)', 'Individual Lessons', 'Annual Concerts'],
  },
  {
    icon: Palette,
    title: 'Visual Arts',
    description: 'Exploration of diverse media and techniques developing creative expression and technical proficiency.',
    highlights: ['Drawing & Painting', 'Sculpture & Ceramics', 'Digital Art & Photography', 'Art History', 'Exhibitions'],
  },
  {
    icon: Drama,
    title: 'Drama & Theatre',
    description: 'Performance arts programme building confidence, communication skills, and collaborative creativity.',
    highlights: ['Acting Techniques', 'Script Analysis', 'Stage Production', 'Musical Theatre', 'Annual Productions'],
  },
  {
    icon: Film,
    title: 'Media & Film Studies',
    description: 'Modern media literacy and filmmaking skills for the digital age.',
    highlights: ['Film Analysis', 'Screenwriting', 'Video Production', 'Editing & Post-Production', 'Film Festival'],
  },
  {
    icon: Image,
    title: 'Design Technology',
    description: 'Creative problem-solving through design thinking and practical making.',
    highlights: ['Product Design', 'Textiles & Fashion', 'Graphic Design', 'CAD/CAM', 'Design Competitions'],
  },
  {
    icon: Users,
    title: 'Dance & Movement',
    description: 'Physical expression through diverse dance forms developing artistry and athleticism.',
    highlights: ['Contemporary & Ballet', 'Cultural Dance Forms', 'Choreography', 'Dance Fitness', 'Showcase Performances'],
  },
]

const achievements = [
  'Annual Arts Festival showcasing 200+ student works',
  'Regional winners: National Art Competition (3 years running)',
  'Music students: 100% distinction in ABRSM exams 2024',
  'Drama production selected for National Schools Festival',
  'Alumni studying at: RADA, Juilliard, Royal Academy of Music',
]

export function AcademicsArts() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="arts-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Creative & Performing Arts</span>
          <h2 id="arts-heading" className="section-title">
            Arts That Inspire
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            We believe creative expression is essential to a complete education.
            Our arts programmes nurture talent, build confidence, and develop the
            creative thinking skills valued in every career path.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {artsProgrammes.map((programme, index) => (
            <motion.article
              key={programme.title}
              className="card p-6 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-oxblood/10 text-oxblood rounded-xl mb-5 group-hover:bg-oxblood group-hover:text-white transition-colors duration-300">
                <programme.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-navy mb-3">{programme.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-5">{programme.description}</p>
              <ul className="space-y-2">
                {programme.highlights.map((highlight, i) => (
                  <li key={highlight} className="flex items-start gap-2 text-sm text-gray-700">
                    <svg className="w-4 h-4 flex-shrink-0 mt-1 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>

        {/* Arts Achievements */}
        <motion.div
          className="mt-16 card-glow p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-heading text-2xl md:text-3xl text-center text-navy mb-10">
            Celebrating Creative Achievement
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement}
                className="flex items-start gap-4 p-4 bg-white/50 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.08 }}
              >
                <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-gold/20 text-gold rounded-lg">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <p className="text-gray-700 leading-relaxed">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}