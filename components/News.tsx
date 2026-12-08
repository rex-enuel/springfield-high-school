'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, ArrowRight, BookOpen, Trophy, Users, Zap } from 'lucide-react'
import { cn, formatDate } from '@/lib/utils'

const categories = [
  { name: 'Academic', color: 'bg-primary/10 text-primary', icon: BookOpen },
  { name: 'Events', color: 'bg-accent/10 text-accent', icon: Calendar },
  { name: 'Sports', color: 'bg-secondary/10 text-secondary', icon: Users },
  { name: 'Achievements', color: 'bg-gold/10 text-gold', icon: Trophy },
  { name: 'Announcements', color: 'bg-purple/10 text-purple', icon: Zap },
]

const news = [
  {
    id: 1,
    category: 'Academic',
    date: '2025-01-15',
    title: 'Springfield Students Excel in 2024 WAEC Examinations',
    excerpt: 'Our students achieved a 100% pass rate with 85% scoring 5 credits and above including Mathematics and English.',
    featured: true,
    image: '/news/waec-success.jpg',
  },
  {
    id: 2,
    category: 'Events',
    date: '2025-01-10',
    title: 'Annual Inter-House Sports Competition Concludes',
    excerpt: 'Blue House emerges overall champion in a thrilling three-day sports festival featuring track, field, and team events.',
    featured: false,
    image: '/news/sports-day.jpg',
  },
  {
    id: 3,
    category: 'Achievements',
    date: '2025-01-05',
    title: 'Robotics Team Wins Regional Championship',
    excerpt: 'Springfield STEM Club\'s robotics team secures first place at the Cross River State Robotics Challenge.',
    featured: false,
    image: '/news/robotics.jpg',
  },
  {
    id: 4,
    category: 'Announcements',
    date: '2025-01-01',
    title: 'Admissions Open for 2025/2026 Academic Year',
    excerpt: 'Applications now open for JS1-SS2. Limited spaces available. Early bird discount until February 28th.',
    featured: false,
    image: '/news/admissions.jpg',
  },
  {
    id: 5,
    category: 'Events',
    date: '2024-12-20',
    title: 'End-of-Year Carol Service and Awards Ceremony',
    excerpt: 'A beautiful celebration of the academic year with student performances, awards, and festive cheer.',
    featured: false,
    image: '/news/carol-service.jpg',
  },
  {
    id: 6,
    category: 'Academic',
    date: '2024-12-10',
    title: 'New ICT Suite Officially Commissioned',
    excerpt: 'State-of-the-art computer laboratory with 50 workstations opens to enhance digital learning.',
    featured: false,
    image: '/news/ict-suite.jpg',
  },
]

const getCategoryStyle = (category: string) => {
  const cat = categories.find(c => c.name === category)
  return cat ? cat.color : 'bg-gray/10 text-gray'
}

const getCategoryIcon = (category: string) => {
  const cat = categories.find(c => c.name === category)
  return cat ? cat.icon : BookOpen
}

export function News() {
  const featuredNews = news.find(n => n.featured)
  const regularNews = news.filter(n => !n.featured)

  return (
    <section id="news" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="news-heading">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Latest Updates</span>
          <h2 id="news-heading" className="section-title">
            News & Announcements
          </h2>
        </motion.div>

        {/* Featured News */}
        {featuredNews && (
          <motion.article
            className="card overflow-hidden md:flex mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative md:w-1/2 min-h-[300px] bg-primary">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-secondary opacity-90" />
              <div className="absolute top-4 left-4 z-10">
                <span className={cn('px-3 py-1 text-xs font-semibold rounded-full', getCategoryStyle(featuredNews.category))}>
                  {featuredNews.category}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                <time className="text-sm text-secondary-light mb-2 block">{formatDate(featuredNews.date)}</time>
                <h3 className="font-heading font-bold text-xl md:text-2xl mb-2">{featuredNews.title}</h3>
                <p className="text-secondary-light text-base leading-relaxed">{featuredNews.excerpt}</p>
              </div>
            </div>
            <div className="md:w-1/2 p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className={cn('px-3 py-1 text-xs font-semibold rounded-full', getCategoryStyle(featuredNews.category))}>
                  {featuredNews.category}
                </span>
                <time className="text-sm text-gray-500">{formatDate(featuredNews.date)}</time>
              </div>
              <h3 className="font-heading font-bold text-2xl text-gray-900 mb-3">{featuredNews.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{featuredNews.excerpt}</p>
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all duration-200"
              >
                Read More
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        )}

        {/* Regular News Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {regularNews.map((article, index) => (
            <motion.article
              key={article.id}
              className="card overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <div className="relative h-48 bg-primary">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-secondary opacity-90" />
                <div className="absolute top-3 left-3 z-10">
                  <span className={cn('px-2 py-1 text-xs font-semibold rounded-full', getCategoryStyle(article.category))}>
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <time className="text-sm text-gray-500">{formatDate(article.date)}</time>
                </div>
                <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>
                <Link
                  href="#"
                  className="inline-flex items-center gap-1 text-accent font-medium text-sm hover:gap-2 transition-all duration-200"
                >
                  Read More
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link href="#" className="btn-outline px-10 py-3">
            View All News
            <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}