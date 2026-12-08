'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, Tag, ArrowRight, Heart, Trophy, Users, BookOpen, Music, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

const news = [
  {
    id: 1,
    date: '15 Jan 2025',
    category: 'Academic',
    title: 'Springfield Students Excel in 2024 WAEC Examinations',
    excerpt: 'Our students achieved a 100% pass rate with 87% scoring 5 credits and above, maintaining our tradition of academic excellence. Three students scored 9 A1s.',
    image: '/images/news/waec-2024.jpg',
    featured: true,
  },
  {
    id: 2,
    date: '08 Jan 2025',
    category: 'Sports',
    title: 'Annual Inter-House Sports Competition Concludes',
    excerpt: 'Eagle House emerged champions in a thrilling three-day event featuring track, field, and team sports across all year groups. New school records set in 400m and long jump.',
    image: '/images/news/sports-2025.jpg',
    featured: false,
  },
  {
    id: 3,
    date: '22 Dec 2024',
    category: 'Achievements',
    title: 'Robotics Team Wins National Championship',
    excerpt: 'Our STEM club represented Cross River State at the National Robotics Olympiad, securing first place in the innovation category with their autonomous agriculture robot.',
    image: '/images/news/robotics-2024.jpg',
    featured: true,
  },
  {
    id: 4,
    date: '15 Dec 2024',
    category: 'Arts',
    title: 'Spectacular Christmas Concert Delights Audience',
    excerpt: 'Over 200 students performed in our annual Christmas concert featuring the school orchestra, choir, jazz band, and drama society. A festive showcase of talent.',
    image: '/images/news/christmas-concert.jpg',
    featured: false,
  },
  {
    id: 5,
    date: '05 Dec 2024',
    category: 'Community',
    title: 'Students Lead Community Health Outreach',
    excerpt: 'Sixth form students organized a free health screening camp for Mayne Avenue residents, partnering with Calabar Teaching Hospital. 300+ community members served.',
    image: '/images/news/health-outreach.jpg',
    featured: false,
  },
  {
    id: 6,
    date: '28 Nov 2024',
    category: 'Admissions',
    title: 'Applications Open for 2025/2026 Academic Year',
    excerpt: 'Early bird applications now open with 10% discount on application fee. Assessment dates scheduled from April to June. Limited places available in key year groups.',
    image: '/images/news/admissions-2025.jpg',
    featured: false,
  },
  {
    id: 7,
    date: '12 Nov 2024',
    category: 'Achievements',
    title: 'Debate Team Crowned Regional Champions',
    excerpt: 'Our senior debate team won the South-South Regional Debate Championship, qualifying for nationals. Best Speaker award won by Year 12 student Chiamaka Okonkwo.',
    image: '/images/news/debate-2024.jpg',
    featured: true,
  },
  {
    id: 8,
    date: '01 Nov 2024',
    category: 'Events',
    title: 'Cultural Festival Celebrates Nigerian Heritage',
    excerpt: 'A vibrant celebration of Nigeria\'s diverse cultures with traditional dances, fashion parade, local cuisine, and cultural exhibitions from all 36 states represented.',
    image: '/images/news/cultural-fest.jpg',
    featured: false,
  },
  {
    id: 9,
    date: '20 Oct 2024',
    category: 'Academic',
    title: 'Cambridge Top in Country Awards for 4 Students',
    excerpt: 'Four Springfield students received Cambridge Outstanding Learner Awards: Top in Nigeria for Mathematics, Physics, Chemistry, and Economics at IGCSE level.',
    image: '/images/news/cambridge-awards.jpg',
    featured: true,
  },
]

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Academic': return BookOpen
    case 'Sports': return Trophy
    case 'Achievements': return Award
    case 'Arts': return Music
    case 'Community': return Heart
    case 'Admissions': return Users
    case 'Events': return Globe
    default: return Tag
  }
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Academic': return 'bg-navy/10 text-navy border-navy/30'
    case 'Sports': return 'bg-oxblood/10 text-oxblood border-oxblood/30'
    case 'Achievements': return 'bg-gold/10 text-gold border-gold/30'
    case 'Arts': return 'bg-purple/10 text-purple border-purple/30'
    case 'Community': return 'bg-green/10 text-green border-green/30'
    case 'Admissions': return 'bg-blue/10 text-blue border-blue/30'
    case 'Events': return 'bg-orange/10 text-orange border-orange/30'
    default: return 'bg-gray/10 text-gray border-gray/30'
  }
}

export function NewsGrid() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="news-grid-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 id="news-grid-heading" className="section-title">Latest News</h2>
        </motion.div>

        {/* Featured Articles */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {news.filter(n => n.featured).map((article, index) => (
            <motion.article
              key={article.id}
              className="card relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy/20 via-navy/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Tag className="w-16 h-16 text-navy/30" aria-hidden="true" />
                </div>
                <div className="absolute top-4 left-4">
                  <span className={cn('px-3 py-1 text-xs font-semibold rounded-full border', getCategoryColor(article.category))}>
                    {article.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <Link href={`/news/${article.id}`} className="btn-gold w-full text-center group-hover:bg-gold-light transition-colors">
                    Read Full Story
                    <ArrowRight className="w-5 h-5 ml-2 inline-block group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="p-6">
                <time className="flex items-center gap-1 text-sm text-gray-500 mb-3" dateTime="2025-01-15">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  {article.date}
                </time>
                <h3 className="font-heading font-semibold text-xl md:text-2xl text-navy mb-3 group-hover:text-oxblood transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{article.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Regular Articles */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {news.filter(n => !n.featured).map((article, index) => (
            <motion.article
              key={article.id}
              className="card group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
            >
              <div className="relative aspect-video overflow-hidden bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-navy/20 via-navy/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Tag className="w-12 h-12 text-navy/30" aria-hidden="true" />
                </div>
                <div className="absolute top-4 left-4">
                  <span className={cn('px-3 py-1 text-xs font-semibold rounded-full border', getCategoryColor(article.category))}>
                    {article.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <time className="flex items-center gap-1 text-sm text-gray-500 mb-3" dateTime="2025-01-08">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  {article.date}
                </time>
                <h3 className="font-heading font-semibold text-lg text-navy mb-3 group-hover:text-oxblood transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>
                <Link
                  href={`/news/${article.id}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-oxblood hover:text-navy transition-colors"
                >
                  Read more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Load More */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button className="btn-secondary inline-flex items-center gap-2">
            Load More Stories
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}