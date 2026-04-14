import React from 'react'
import { motion } from 'framer-motion'

export function StatsBar() {
  const stats = [
    { value: '10,000+', label: 'Students Reached' },
    { value: '$26,000+', label: 'Scholarships Awarded' },
    { value: '12', label: 'Scholarship Recipients' },
    { value: '5+', label: 'Programs Supported' },
  ]

  return (
    <section
      id="stats"
      className="bg-navy-light border-y border-navy py-12 relative z-20"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-navy-dark/50">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center px-4"
            >
              <div className="font-heading text-4xl md:text-6xl text-gold mb-2 drop-shadow-sm">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-gray-400 uppercase tracking-widest font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
