'use client'

import { motion } from 'framer-motion'
import { Award, TrendingUp, GraduationCap, Globe, Star, Target } from 'lucide-react'
import { cn } from '@/lib/utils'

const results = [
  {
    category: 'WAEC / NECO (Nigerian Curriculum)',
    color: 'navy',
    icon: GraduationCap,
    stats: [
      { label: 'Overall Pass Rate', value: '100%', year: '2024' },
      { label: '5 Credits incl. Eng & Math', value: '87%', year: '2024' },
      { label: 'Distinction (A1-B3) Rate', value: '62%', year: '2024' },
      { label: 'Best Student (9 A1s)', value: '3 students', year: '2024' },
    ],
    trend: '+3% vs 2023',
  },
  {
    category: 'Cambridge IGCSE (British Curriculum)',
    color: 'oxblood',
    icon: Globe,
    stats: [
      { label: 'A* - A Grades', value: '78%', year: '2024' },
      { label: 'A* - C Grades', value: '96%', year: '2024' },
      { label: 'Top in Country Awards', value: '4', year: '2024' },
      { label: 'Top in World Awards', value: '1', year: '2024' },
    ],
    trend: '+5% A*-A vs 2023',
  },
  {
    category: 'Cambridge A-Levels',
    color: 'gold',
    icon: Award,
    stats: [
      { label: 'A* - A Grades', value: '65%', year: '2024' },
      { label: 'A* - B Grades', value: '89%', year: '2024' },
      { label: 'A* - E Pass Rate', value: '100%', year: '2024' },
      { label: 'Straight A* Students', value: '7', year: '2024' },
    ],
    trend: '+8% A*-A vs 2023',
  },
]

const universityDestinations = [
  { country: 'Nigeria', universities: ['University of Lagos', 'Covenant University', 'University of Ibadan', 'ABU Zaria', 'UNN'], count: 45 },
  { country: 'United Kingdom', universities: ['University of Birmingham', 'University of Manchester', 'King\'s College London', 'University of Bristol', 'University of Leeds'], count: 28 },
  { country: 'USA', universities: ['Howard University', 'Georgia Tech', 'University of Houston', 'Texas A&M', 'Purdue University'], count: 18 },
  { country: 'Canada', universities: ['University of Toronto', 'University of British Columbia', 'McGill University', 'University of Waterloo', 'Western University'], count: 12 },
  { country: 'Others', universities: ['Ghana, South Africa, UAE, Malaysia, Germany'], count: 8 },
]

const testimonials = [
  {
    name: 'Chiamaka O.',
    year: 'Class of 2024',
    university: 'University of Birmingham (Medicine)',
    quote: 'The dual curriculum gave me options. My IGCSE A*s secured my UK medicine offer, while my WAEC distinctions kept Nigerian universities open as backup.',
    avatar: 'CO',
  },
  {
    name: 'David A.',
    year: 'Class of 2023',
    university: 'Covenant University (Computer Science)',
    quote: 'The robotics programme and coding curriculum prepared me perfectly for university. I started my CS degree already knowing Python, Java, and Git.',
    avatar: 'DA',
  },
  {
    name: 'Fatima K.',
    year: 'Class of 2024',
    university: 'University of Toronto (Engineering)',
    quote: 'My A-Level teachers went above and beyond — extra classes, past paper sessions, university application guidance. I felt fully prepared.',
    avatar: 'FK',
  },
]

export function AcademicsResults() {
  return (
    <section id="results" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="results-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Results</span>
          <h2 id="results-heading" className="section-title">
            Outcomes That Speak Volumes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Consistently outstanding results across both curricula, with graduates securing places
            at top universities worldwide.
          </p>
        </motion.div>

        {/* Results by Curriculum */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {results.map((result, index) => (
            <motion.article
              key={result.category}
              className="card p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={cn(
                    'inline-flex items-center justify-center w-12 h-12 rounded-xl',
                    result.color === 'navy' && 'bg-navy/10 text-navy',
                    result.color === 'oxblood' && 'bg-oxblood/10 text-oxblood',
                    result.color === 'gold' && 'bg-gold/10 text-gold'
                  )}
                >
                  <result.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-navy">{result.category}</h3>
              </div>

              <div className="space-y-4 mb-6">
                {result.stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  >
                    <div>
                      <div className="font-medium text-gray-700">{stat.label}</div>
                      <div className="text-sm text-gray-500">{stat.year}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-heading font-bold text-2xl" style={{ color: `var(--${result.color})` }}>{stat.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium" style={{ color: `var(--${result.color})` }}>
                  <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  {result.trend}
                </div>
                <span className="px-2 py-1 text-xs font-semibold rounded-full" style={{ backgroundColor: `var(--${result.color})`, opacity: 0.1, color: `var(--${result.color})` }}>
                  2024 Results
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* University Destinations */}
        <motion.div
          className="card-glow p-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="font-heading text-2xl text-center text-navy mb-8">University Destinations 2024</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {universityDestinations.map((dest, index) => (
              <motion.div
                key={dest.country}
                className="text-center p-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
              >
                <div className="font-heading text-4xl font-bold text-navy mb-2">{dest.count}</div>
                <div className="font-semibold text-gray-700 mb-3">{dest.country}</div>
                <div className="text-sm text-gray-600 space-y-1">
                  {dest.universities.slice(0, 3).map((uni, i) => (
                    <div key={uni}>{uni}</div>
                  ))}
                  {dest.universities.length > 3 && (
                    <div className="text-gold font-medium">+{dest.universities.length - 3} more</div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="font-heading text-3xl font-bold text-navy">111</p>
            <p className="text-gray-600">Total University Placements</p>
          </div>
        </motion.div>

        {/* Alumni Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-heading text-2xl text-center text-navy mb-10">Alumni Voices</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.article
                key={testimonial.name}
                className="card p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 flex-shrink-0 rounded-full bg-gold/20 text-gold flex items-center justify-center font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-navy">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.year}</div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mb-3">"{testimonial.quote}"</p>
                <div className="text-gold text-sm font-medium">{testimonial.university}</div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}