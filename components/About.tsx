'use client'

import { motion } from 'framer-motion'

const FEATURES = [
  {
    icon: '🔥',
    title: 'Freshly Made',
    description: 'Every order cooked to order, never reheated.',
  },
  {
    icon: '📍',
    title: 'Easy to Find',
    description: 'Opposite Thika Technical Training Institute, Thika Town.',
  },
  {
    icon: '💬',
    title: 'Order on WhatsApp',
    description: 'Just tap, pick your meal, and send. We handle the rest.',
  },
]

export default function About() {
  return (
    <section id="about" className="w-full py-16 sm:py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Why Cravy Bites?</h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              className="bg-background rounded-lg p-6 sm:p-8 border border-border text-center"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
