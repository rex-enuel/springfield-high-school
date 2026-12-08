'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Shield, GraduationCap, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Admissions', href: '/admissions' },
  { name: 'Academics', href: '/academics' },
  { name: 'News', href: '/news' },
  { name: 'Contact', href: '/contact' },
]

const drawerNavigation = [
  ...navigation,
  { name: 'Leadership', href: '/leadership' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isDrawerOpen])

  const closeDrawer = () => setIsDrawerOpen(false)

  return (
    <>
      {/* Header Bar */}
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'
            : 'bg-transparent'
        )}
      >
        <nav className="container-custom" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 text-primary font-heading font-bold text-xl md:text-2xl"
              aria-label="Springfield High School Home"
            >
              <GraduationCap className="w-8 h-8 text-accent" aria-hidden="true" />
              <span className="hidden sm:block">Springfield High School</span>
              <span className="sm:hidden">SHS</span>
            </Link>

            {/* Desktop Navigation - Hidden on mobile, shown on md+ */}
            <div className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-gray-700 hover:text-accent transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full"
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/admissions"
                className="btn-primary text-sm px-6 py-2.5 hidden sm:inline-flex"
              >
                Apply Now
              </Link>
            </div>

            {/* Mobile/Tablet Drawer Trigger */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-accent transition-colors"
              onClick={() => setIsDrawerOpen(true)}
              aria-expanded={isDrawerOpen}
              aria-controls="side-drawer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Side Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/50 md:hidden"
              onClick={closeDrawer}
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.aside
              id="side-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 z-60 w-full max-w-sm md:max-w-md lg:max-w-lg h-full bg-white shadow-2xl md:hidden flex flex-col"
              role="navigation"
              aria-label="Main navigation"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between h-16 px-6 border-b border-gray-100">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-primary font-heading font-bold text-xl"
                  aria-label="Springfield High School Home"
                  onClick={closeDrawer}
                >
                  <GraduationCap className="w-8 h-8 text-accent" aria-hidden="true" />
                  <span>Springfield High School</span>
                </Link>
                <button
                  onClick={closeDrawer}
                  className="p-2 text-gray-700 hover:text-accent transition-colors rounded-lg hover:bg-gray-100"
                  aria-label="Close navigation menu"
                >
                  <X className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Navigation Links */}
              <nav className="flex-1 py-6 px-6 overflow-y-auto">
                <ul className="space-y-1" role="list">
                  {drawerNavigation.map((item, index) => (
                    <motion.li
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        className="flex items-center justify-between px-4 py-4 text-base font-medium text-gray-700 hover:text-accent hover:bg-gray-50 rounded-xl transition-colors duration-200 group"
                      >
                        <span>{item.name}</span>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors" aria-hidden="true" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                {/* Apply Now CTA in Drawer */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: drawerNavigation.length * 0.05 }}
                  className="mt-8 pt-6 border-t border-gray-100"
                >
                  <Link
                    href="/admissions"
                    onClick={closeDrawer}
                    className="btn-primary w-full text-center py-4 text-base"
                  >
                    Apply Now
                  </Link>
                </motion.div>
              </nav>

              {/* Drawer Footer */}
              <div className="p-6 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-accent transition-colors" aria-label="Facebook">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-accent transition-colors" aria-label="Instagram">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 5.775.132 4.905.598 4.147 1.356c-.758.758-1.224 1.627-1.275 2.907C2.312 5.77 2.298 6.178 2.298 7.46c0 1.28.014 1.688.071 2.917.598.758 1.065 1.628 1.357 2.907.758.758 1.627 1.224 2.907 1.275C5.77 21.688 6.178 21.702 7.46 21.702c1.28 0 1.688-.014 2.917-.071.758-.598 1.628-1.065 2.907-1.357.758-.758 1.224-1.627 1.275-2.907C18.228 18.23 18.242 17.822 18.242 16.54c0-1.28-.014-1.688-.071-2.917-.598-.758-1.065-1.628-1.357-2.907-.758-.758-1.627-1.224-2.907-1.275C12.23 2.312 11.822 2.298 10.54 2.298c-1.28 0-1.688.014-2.917.071-.758.598-1.628 1.065-2.907 1.357-.758.758-1.224 1.627-1.275 2.907C2.298 10.54 2.312 10.948 2.312 12.23c0 1.28.014 1.688.071 2.917.598.758 1.065 1.628 1.357 2.907.758.758 1.627 1.224 2.907 1.275C5.77 18.228 6.178 18.242 7.46 18.242c1.28 0 1.688-.014 2.917-.071.758-.598 1.628-1.065 2.907-1.357.758-.758 1.224-1.627 1.275-2.907C18.228 5.77 18.242 5.362 18.242 4.08c0-1.28-.014-1.688-.071-2.917-.598-.758-1.065-1.628-1.357-2.907-.758-.758-1.627-1.224-2.907-1.275C12.23 0 11.822 0 10.54 0H12z"/></svg>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-accent transition-colors" aria-label="Twitter">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-accent transition-colors" aria-label="YouTube">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-accent transition-colors" aria-label="LinkedIn">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </a>
                </div>
                <p className="mt-4 text-sm text-gray-500 text-center">
                  20 Mayne Avenue, Calabar, Cross River State, Nigeria
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}