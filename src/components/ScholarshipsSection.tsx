import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Award, School } from 'lucide-react'

export function ScholarshipsSection() {
  const scholarships = [
    {
      id: 1,
      name: 'Beck Paspalas',
      school: "Saint George's School",
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 2,
      name: 'Caitlin Pearce',
      school: 'Shawnigan Lake School',
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 3,
      name: 'Chris Rose-Tregear',
      school: 'Claremont Secondary',
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 4,
      name: 'Hailey Hibbs',
      school: 'D.W. Poppy Secondary',
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 5,
      name: 'Jonty Nichols',
      school: 'Shawnigan Lake School',
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 6,
      name: 'Joshua duToit',
      school: 'Carson Graham Secondary',
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 7,
      name: 'Kate Kristianson',
      school: 'Claremont Secondary',
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 8,
      name: 'Lanae Davenport',
      school: 'Robert Bateman Secondary',
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 9,
      name: 'Liam James',
      school: 'Sir Charles Tupper Secondary',
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 10,
      name: 'Piper Jorgenson',
      school: 'Belmont Secondary',
      type: 'Post-Secondary Scholarship',
      amount: '$2,000',
      icon: GraduationCap,
    },
    {
      id: 11,
      name: 'Brighton Feldman',
      school: 'UVIC',
      type: 'Front Row Scholarship',
      amount: '$3,000',
      icon: Award,
    },
    {
      id: 12,
      name: 'Alli Dobson',
      school: 'WJ Mouat Secondary',
      type: 'Front Row Scholarship',
      amount: '$3,000',
      icon: Award,
    },
  ]

  return (
    <section id="scholarships" className="py-20 bg-navy-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-4">
            2023 Scholarship Recipients
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Friends of Rugby BC awarded ten $2,000 Post-Secondary Scholarships and two $3,000
            Front Row Scholarships to outstanding student athletes committed to rugby and education.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {scholarships.map((recipient, index) => {
            const Icon = recipient.icon
            return (
              <motion.div
                key={recipient.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`bg-navy border rounded-lg overflow-hidden hover:border-gold/50 transition-colors ${
                  recipient.type === 'Front Row Scholarship'
                    ? 'border-gold/30'
                    : 'border-navy-light'
                }`}
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        recipient.type === 'Front Row Scholarship'
                          ? 'bg-gold/20'
                          : 'bg-navy-light'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          recipient.type === 'Front Row Scholarship'
                            ? 'text-gold'
                            : 'text-gray-400'
                        }`}
                      />
                    </div>
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        recipient.type === 'Front Row Scholarship'
                          ? 'text-gold'
                          : 'text-gray-500'
                      }`}
                    >
                      {recipient.amount}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl text-white mb-1">
                    {recipient.name}
                  </h3>
                  <div className="flex items-center text-gray-400 text-sm mb-2">
                    <School className="w-4 h-4 mr-2 text-gold/60" />
                    {recipient.school}
                  </div>
                  <span
                    className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded ${
                      recipient.type === 'Front Row Scholarship'
                        ? 'bg-gold/10 text-gold'
                        : 'bg-navy-light text-gray-400'
                    }`}
                  >
                    {recipient.type}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
