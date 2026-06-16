'use client'

import { motion } from 'framer-motion'

const WHATSAPP_NUMBER = '254123456789' // Replace with actual number

export default function Contact() {
  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi Cravy Bites! I'd like to place an order.")
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank')
  }

  return (
    <section id="contact" className="w-full py-16 sm:py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card border border-border rounded-lg p-8 sm:p-12 text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-8">Get in Touch</h2>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="text-3xl mb-2">📍</div>
              <h3 className="font-bold text-lg mb-2">Location</h3>
              <p className="text-muted">Opposite Thika Technical Training Institute, Thika</p>
            </div>

            <div>
              <div className="text-3xl mb-2">💬</div>
              <h3 className="font-bold text-lg mb-2">WhatsApp</h3>
              <p className="text-muted">+254 123 456 789</p>
            </div>

            <div>
              <div className="text-3xl mb-2">🕐</div>
              <h3 className="font-bold text-lg mb-2">Hours</h3>
              <p className="text-muted">Mon–Sun 8:00 AM – 9:00 PM</p>
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openWhatsApp}
            className="inline-flex items-center gap-2 bg-success hover:bg-success/90 text-background font-bold py-3 px-8 rounded-lg transition"
          >
            <span className="text-xl">💬</span>
            Chat with Us on WhatsApp
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
