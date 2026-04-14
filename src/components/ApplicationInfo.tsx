import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

export function ApplicationInfo() {
  const criteria = [
    {
      title: 'Graduating High School Student',
      description: 'Applicants must be graduating from a high school in British Columbia.',
    },
    {
      title: 'BC Rugby Eligible',
      description: 'Must have played for or be eligible to play for BC Rugby.',
    },
    {
      title: 'Post-Secondary Commitment',
      description:
        'Committed to pursuing post-secondary education — not necessarily university or college.',
    },
    {
      title: 'Front Row Scholarship (Special)',
      description:
        'For props and hookers, grade 12 to 2nd year university age group. Availability may vary by year.',
    },
  ]

  return (
    <section id="apply" className="py-20 bg-navy relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-navy-light/30 skew-x-12 translate-x-32 z-0"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-4">
            Apply for a Scholarship
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Friends of Rugby BC is accepting applications for the 2026 scholarship year.
            Review the eligibility criteria below and submit your application.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-navy-dark rounded-lg overflow-hidden border border-navy-light shadow-2xl">
            <div className="p-6 bg-navy-light border-b border-navy-light/50">
              <h3 className="text-gold font-bold uppercase tracking-wider text-lg font-heading">
                Eligibility Criteria
              </h3>
            </div>

            <div className="divide-y divide-navy-light/50">
              {criteria.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-6 hover:bg-navy-light/20 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-gold shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-white text-lg mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-6 bg-navy-light/30 border-t border-navy-light/50">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-gray-400 text-sm">
                  Applications for the 2026 scholarship year are now open.
                </p>
                <a
                  href="https://friendsofrugbybc.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gold hover:bg-gold-light text-navy font-bold py-3 px-8 rounded transition-colors uppercase tracking-wider text-sm whitespace-nowrap"
                >
                  Submit Application
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm italic">
              * Front Row Scholarship availability for 2026 is to be determined.
              Please check back for updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
