import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function ProgramsSection() {
  const programs = [
    {
      id: 'scholarships',
      name: 'Post-Secondary Scholarships',
      description:
        'Ten $2,000 scholarships awarded annually to graduating high school student athletes who have played for or are eligible to play for BC Rugby and are committed to post-secondary education.',
      image: '/scholarship-action.jpeg',
    },
    {
      id: 'front-row',
      name: 'Front Row Scholarships',
      description:
        'Specialized $3,000 scholarships for props and hookers — the front row positions — recognizing dedication to one of rugby\'s most demanding roles. For grade 12 to 2nd year university age group.',
      image: '/frontrow-action.jpeg',
    },
    {
      id: 'tight5',
      name: 'Tight 5 Coaching Clinic',
      description:
        'Elite coaching clinics led by Jamie Cudmore and John Tait at UBC, focused on developing scrummaging and forward play skills across all youth age grades in BC.',
      image: '/cudmore-coaching.jpg',
    },
    {
      id: 'community',
      name: 'Community Rugby Programs',
      description:
        'Supporting grassroots initiatives including Ravens in Rugby (giving 10,000+ students access), Thunder Rugby (Indigenous youth), Advantage Rugby (Fraser Valley), and MEND Canada.',
      image: '/ravens-image4.jpg',
    },
  ]

  return (
    <section id="programs" className="py-20 bg-navy">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-white mb-4">
            Our Programs
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            From scholarships to coaching clinics to community development — Friends of Rugby BC
            invests in the future of youth rugby across British Columbia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-navy-light rounded-lg overflow-hidden flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors z-10 duration-300"></div>
                <img
                  src={program.image}
                  alt={program.name}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow relative">
                <div className="absolute top-0 left-6 w-12 h-1 bg-gold -translate-y-1/2"></div>
                <h3 className="font-heading text-2xl text-white mb-3">
                  {program.name}
                </h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
                  {program.description}
                </p>
                <a
                  href={`#program-${program.id}`}
                  className="inline-flex items-center text-gold hover:text-white font-bold uppercase tracking-wider text-sm transition-colors mt-auto"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
