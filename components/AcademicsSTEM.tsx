'use client'

import { motion } from 'framer-motion'
import { Microscope, Code, Cpu, FlaskConical, Calculator, Atom, Award, Rocket } from 'lucide-react'
import { cn } from '@/lib/utils'

const stemPrograms = [
  {
    icon: Microscope,
    title: 'Advanced Sciences',
    description: 'Physics, Chemistry, and Biology taught in university-grade laboratories with research-grade equipment. Students conduct independent investigations from Year 9.',
    highlights: ['CRISPR gene editing workshops', 'Particle physics masterclasses', 'Environmental monitoring projects'],
    color: 'navy',
  },
  {
    icon: Code,
    title: 'Computer Science & Coding',
    description: 'Progressive coding curriculum from Scratch (Primary) to Python, Java, and C++ (Secondary). Microsoft Imagine Academy and Cisco Networking Academy partner.',
    highlights: ['App development capstone', 'Cybersecurity fundamentals', 'AI/ML introduction'],
    color: 'oxblood',
  },
  {
    icon: Cpu,
    title: 'Robotics & Engineering',
    description: 'Dedicated robotics lab with VEX, Arduino, and Raspberry Pi platforms. Competitive teams in national and international robotics olympiads.',
    highlights: ['National champions 2024', 'Autonomous vehicle projects', 'Industry mentorship programme'],
    color: 'gold',
  },
  {
    icon: FlaskConical,
    title: 'Mathematics Excellence',
    description: 'Accelerated mathematics with Further Maths, Olympiad training, and university-level topics. Regular competitors in Kangaroo, AMC, and Nigerian Mathematics Olympiad.',
    highlights: ['40+ Olympiad medals', 'University mentorship', 'Research paper publications'],
    color: 'navy',
  },
  {
    icon: Atom,
    title: 'STEM Research Programme',
    description: 'Year 10-13 students undertake independent research projects with university and industry mentors. Annual STEM Symposium showcases student innovations.',
    highlights: ['Published student research', 'Patent applications', 'International fair entries'],
    color: 'oxblood',
  },
  {
    icon: Rocket,
    title: 'Space & Aerospace',
    description: 'Partnership with NASRDA and international space education programmes. Satellite tracking, rocketry club, and annual space camp.',
    highlights: ['CubeSat development', 'ISS communication', 'Astronaut mentorship'],
    color: 'gold',
  },
]

const achievements = [
  { label: 'National Robotics Champions', year: '2024', icon: Award },
  { label: 'Mathematics Olympiad Gold', year: '2023, 2024', icon: Award },
  { label: 'Microsoft Showcase School', year: '2023-Present', icon: Award },
  { label: 'Cambridge STEM Award', year: '2022', icon: Award },
]

export function AcademicsSTEM() {
  return (
    <section id="stem" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="stem-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">STEM Education</span>
          <h2 id="stem-heading" className="section-title">
            Innovation Starts Here
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Cutting-edge facilities, industry partnerships, and competition-winning programmes
            prepare students for the careers of tomorrow.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {stemPrograms.map((program, index) => (
            <motion.article
              key={program.title}
              className="card p-6 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
            >
              <div
                className={cn(
                  'inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5',
                  program.color === 'navy' && 'bg-navy/10 text-navy',
                  program.color === 'oxblood' && 'bg-oxblood/10 text-oxblood',
                  program.color === 'gold' && 'bg-gold/10 text-gold'
                )}
                aria-hidden="true"
              >
                <program.icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-navy mb-3">{program.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{program.description}</p>
              <ul className="space-y-2">
                {program.highlights.map((highlight, i) => (
                  <motion.li
                    key={highlight}
                    className="flex items-center gap-2 text-sm text-gray-700"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  >
                    <svg className="w-4 h-4 text-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {highlight}
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>

        {/* Achievements */}
        <motion.div
          className="card-glow p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-heading text-2xl text-center text-navy mb-8">Recent Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                className="text-center p-4 bg-white/50 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gold/10 text-gold rounded-full mb-3">
                  <achievement.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="font-semibold text-navy mb-1">{achievement.label}</div>
                <div className="text-gold text-sm font-medium">{achievement.year}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Facilities */}
        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            { icon: Microscope, title: '6 Science Labs', desc: 'Physics, Chemistry, Biology + 3 specialist research labs' },
            { icon: Code, title: '3 ICT Suites', desc: '120+ workstations, 1Gbps fiber, Microsoft/Cisco certified' },
            { icon: Cpu, title: 'Robotics Lab', desc: 'VEX, Arduino, Pi, 3D printers, laser cutter, CNC' },
          ].map((facility, index) => (
            <motion.div
              key={facility.title}
              className="card p-6 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-navy/10 text-navy rounded-xl mb-4">
                <facility.icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <h4 className="font-heading font-semibold text-xl text-navy mb-2">{facility.title}</h4>
              <p className="text-gray-600">{facility.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}