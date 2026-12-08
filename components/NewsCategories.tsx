'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const categories = ['All', 'Academic', 'Events', 'Sports', 'Achievements', 'Admissions', 'Community', 'Arts']

export function NewsCategories() {
  const [activeCategory, setActiveCategory] = useState('All')

  return (
    <section className="py-8 bg-white border-y border-gray-100" aria-label="News categories">
      <div className="container-custom">
        <motion.div
          className="flex flex-wrap gap-2 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-5 py-2 text-sm font-semibold rounded-full transition-all duration-200',
                activeCategory === category
                  ? 'bg-oxblood text-white shadow-lg shadow-oxblood/25'
                  : 'bg-gray-50 text-gray-600 hover:bg-oxblood hover:text-white border border-gray-200'
              )}
              aria-pressed={activeCategory === category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}