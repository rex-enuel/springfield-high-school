'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, ArrowRight, Tag } from 'lucide-react'
import { cn } from '@/lib/utils'

const news = [
  {
    date: '15 Jan 2025',
    category: 'Academic',
    title: 'Springfield Students Excel in 2024 WAEC Examinations',
    excerpt: 'Our students achieved a 100% pass rate with 85% scoring 5 credits and above, maintaining our tradition of academic excellence.',
    image: '/images/news/waec-2024.jpg',
  },
  {
    date: '08 Jan 2025',
    category: 'Events',
    title: 'Annual Inter-House Sports Competition Concludes',
    excerpt: 'Eagle House emerged champions in a thrilling three-day event featuring track, field, and team sports across all year groups.',
    image: '/images/news/sports-2025.jpg',
  },
  {
    date: '22 Dec 2024',
    category: 'Achievement',
    title: 'Robotics Team Wins National Championship',
    excerpt: 'Our STEM club represented Cross River State at the National Robotics Olympiad, securing first place in the innovation category.',
    image: '/images/news/robotics-2024.jpg',
  },
]

const categories = ['All', 'Academic', 'Events', 'Achievement', 'Admissions', 'Community']

export function NewsPreview() {
  return (
    <section id="news" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="news-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Latest News</span>
          <h2 id="news-heading" className="section-title">
            Stories That Inspire
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap gap-2 justify-center mb-10"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {categories.map((cat, index) => (
            <button
              key={cat}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-full transition-all duration-200',
                index === 0
                  ? 'bg-oxblood text-white'
                  : 'bg-white text-gray-600 hover:bg-oxblood hover:text-white border border-gray-200'
              )}
              aria-pressed={index === 0}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* News Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {news.map((article, index) => (
            <motion.article
              key={article.title}
              className="card group"
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              {/* Image Placeholder */}
              <div className="relative aspect-video overflow-hidden bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-navy/20 via-navy/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Tag className="w-12 h-12 text-navy/30" aria-hidden="true" />
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-semibold bg-oxblood text-white rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <time className="flex items-center gap-1 text-sm text-gray-500 mb-3" dateTime="2025-01-15">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  {article.date}
                </time>
                <h3 className="font-heading font-semibold text-xl text-navy mb-3 group-hover:text-oxblood transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">{article.excerpt}</p>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1 text-sm font-medium text-oxblood hover:text-navy transition-colors"
                >
                  Read more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link href="/news" className="btn-secondary inline-flex items-center gap-2">
            View All News & Events
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}