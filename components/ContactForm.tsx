'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, User, MapPin, Send, CheckCircle, Loader2 } from 'lucide-react'
import { cn } from '../lib/utils'

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    else if (formData.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    await new Promise(resolve => setTimeout(resolve, 1500))
    setStatus('success')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  return (
    <section id="form" className="py-20 md:py-28 lg:py-32 bg-gray-50" aria-labelledby="form-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Send a Message</span>
          <h2 id="form-heading" className="section-title">
            We're Here to Help
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Fill out the form below and our team will respond within 24 hours.
            For urgent inquiries, please call us directly.
          </p>
        </motion.div>

        <motion.div
          className="card-glow p-8 md:p-12 max-w-2xl mx-auto"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {status === 'success' ? (
            <motion.div
              className="text-center py-12"
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gold/10 text-gold rounded-full mb-6">
                <CheckCircle className="w-10 h-10" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-2xl text-navy mb-3">Message Sent Successfully!</h3>
              <p className="text-gray-600 mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <button
                onClick={() => setStatus('idle')}
                className="btn-secondary inline-flex items-center gap-2"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="label flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" aria-hidden="true" />
                    Full Name <span className="text-oxblood">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={cn('input-field', errors.name && 'border-oxblood focus:ring-oxblood')}
                    placeholder="John Doe"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    disabled={status === 'submitting'}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-oxblood" role="alert">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="label flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" aria-hidden="true" />
                    Email Address <span className="text-oxblood">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={cn('input-field', errors.email && 'border-oxblood focus:ring-oxblood')}
                    placeholder="john@example.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    disabled={status === 'submitting'}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-oxblood" role="alert">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="label flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" aria-hidden="true" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="+234 803 123 4567"
                    disabled={status === 'submitting'}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="label flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" aria-hidden="true" />
                    Subject <span className="text-oxblood">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={cn('input-field', errors.subject && 'border-oxblood focus:ring-oxblood')}
                    aria-invalid={errors.subject ? 'true' : 'false'}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    disabled={status === 'submitting'}
                  >
                    <option value="">Select a topic</option>
                    <option value="admissions">Admissions Inquiry</option>
                    <option value="academics">Academic Programmes</option>
                    <option value="fees">Fees & Scholarships</option>
                    <option value="tour">Schedule a Campus Tour</option>
                    <option value="careers">Career Opportunities</option>
                    <option value="partnerships">Partnerships & Collaborations</option>
                    <option value="alumni">Alumni Relations</option>
                    <option value="general">General Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && (
                    <p id="subject-error" className="mt-1 text-sm text-oxblood" role="alert">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="label flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" aria-hidden="true" />
                  Message <span className="text-oxblood">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className={cn('input-field resize-none', errors.message && 'border-oxblood focus:ring-oxblood')}
                  placeholder="Tell us how we can help you..."
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                  disabled={status === 'submitting'}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-1 text-sm text-oxblood" role="alert">{errors.message}</p>
                ) : (
                  <p id="message-hint" className="mt-1 text-sm text-gray-400">Minimum 20 characters</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-gold w-full md:w-auto px-10 py-4 flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5" aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="text-sm text-gray-500 text-center">
                By submitting this form, you agree to our{' '}
                <a href="/privacy" className="underline hover:text-oxblood">Privacy Policy</a>
                {' '}and consent to being contacted regarding your inquiry.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}