'use client'

import { motion } from 'framer-motion'
import { MapPin, Navigation, ExternalLink, Mail, GraduationCap } from 'lucide-react'

export function ContactMap() {
  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white" aria-labelledby="map-heading">
      <div className="container-custom">
        <motion.div
          className="section-header"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Location</span>
          <h2 id="map-heading" className="section-title">
            Find Us in Calabar
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Map Placeholder */}
          <div className="relative">
            <div className="aspect-video bg-gray-100 rounded-2xl overflow-hidden relative">
              {/* Google Maps Embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.5!2d8.333!3d4.958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1042a8b8c8d8e8f8%3A0x1234567890abcdef!2s20%20Mayne%20Ave%2C%20Calabar!5e0!3m2!1sen!2sng!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Springfield High School Location - 20 Mayne Avenue, Calabar"
                className="absolute inset-0 w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-auto">
                <div className="flex items-center gap-2 text-lg font-semibold mb-1">
                  <MapPin className="w-6 h-6 text-gold" aria-hidden="true" />
                  Springfield High School
                </div>
                <p className="text-white/80">20 Mayne Avenue, Calabar, Cross River State</p>
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="space-y-8">
            <motion.div
              className="card p-6"
              initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="font-heading text-xl text-navy mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-oxblood" aria-hidden="true" />
                Our Address
              </h3>
              <address className="text-gray-600 leading-relaxed not-italic">
                <p className="font-medium">Springfield High School</p>
                <p>20 Mayne Avenue</p>
                <p>Calabar, Cross River State</p>
                <p>Nigeria</p>
              </address>
            </motion.div>

            <motion.div
              className="card p-6"
              initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="font-heading text-xl text-navy mb-4 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-oxblood" aria-hidden="true" />
                Getting Here
              </h3>
              <div className="space-y-3 text-gray-600">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-navy/10 text-navy rounded-xl text-sm font-bold">1</div>
                  <div>
                    <p className="font-medium">By Car/Taxi</p>
                    <p className="text-sm">From Calabar Airport: 25 min via Murtala Muhammed Highway</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-navy/10 text-navy rounded-xl text-sm font-bold">2</div>
                  <div>
                    <p className="font-medium">By Public Transport</p>
                    <p className="text-sm">Keke/taxi from any major park to Mayne Avenue junction</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-navy/10 text-navy rounded-xl text-sm font-bold">3</div>
                  <div>
                    <p className="font-medium">School Transport</p>
                    <p className="text-sm">Door-to-door bus service covering all major Calabar routes</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="card p-6"
              initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="font-heading text-xl text-navy mb-4 flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-oxblood" aria-hidden="true" />
                Quick Links
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://maps.google.com/?q=20+Mayne+Avenue+Calabar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-navy/5 hover:text-navy transition-colors"
                >
                  <MapPin className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span className="text-sm font-medium">Google Maps</span>
                </a>
                <a
                  href="https://waze.com/ul?q=20%20Mayne%20Avenue%20Calabar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-navy/5 hover:text-navy transition-colors"
                >
                  <Navigation className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span className="text-sm font-medium">Waze</span>
                </a>
                <a
                  href="/contact"
                  className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-navy/5 hover:text-navy transition-colors"
                >
                  <Mail className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span className="text-sm font-medium">Contact Us</span>
                </a>
                <a
                  href="/admissions"
                  className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-navy/5 hover:text-navy transition-colors"
                >
                  <GraduationCap className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span className="text-sm font-medium">Admissions</span>
                </a>
              </div>
            </motion.div>

            {/* Landmarks */}
            <motion.div
              className="card p-6"
              initial={false}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="font-heading text-xl text-navy mb-4">Nearby Landmarks</h3>
              <div className="grid grid-cols-2 gap-3 text-gray-600">
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                  <MapPin className="w-4 h-4 text-oxblood" aria-hidden="true" />
                  <span className="text-sm">Calabar Airport (25 min)</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                  <MapPin className="w-4 h-4 text-oxblood" aria-hidden="true" />
                  <span className="text-sm">University of Calabar (15 min)</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                  <MapPin className="w-4 h-4 text-oxblood" aria-hidden="true" />
                  <span className="text-sm">Calabar Teaching Hospital (10 min)</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                  <MapPin className="w-4 h-4 text-oxblood" aria-hidden="true" />
                  <span className="text-sm">Tinapa Resort (30 min)</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}