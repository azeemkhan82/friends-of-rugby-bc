import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function NewsSection() {
  const news = [
    {
      id: 1,
      title: 'Friends of Rugby Gave 10,000 Students Access to Rugby',
      excerpt:
        'Through the Ravens in Rugby program, Friends of Rugby BC helped bring rugby to over 10,000 students across Vancouver schools including Queen Mary, Lord Byng, Van Tech, and Point Grey.',
      date: 'MAR 3, 2026',
      category: 'COMMUNITY IMPACT',
      image: '/ravens-image3.jpg',
    },
    {
      id: 2,
      title: 'MEND Canada: Reconciliation Through Rugby',
      excerpt:
        'FoRBC proudly sponsors MEND Canada, an Indigenous-led nonprofit running immersive 5-6 week rugby programs in First Nations communities. 80 children participated in the most recent program.',
      date: 'MAR 5, 2026',
      category: 'MEND',
      image: '/mend-rugby.jpg',
    },
    {
      id: 3,
      title: 'Tight 5 Coaching Clinic Returns to UBC',
      excerpt:
        'Led by rugby legends Jamie Cudmore and John Tait, the Tight 5 Coaching Clinic at UBC focuses on developing elite scrummaging and forward play skills for youth across BC.',
      date: 'AUG 4, 2023',
      category: 'SPONSORSHIP',
      image:
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1170&auto=format&fit=crop',
    },
  ]

  return (
    <section id="news" className="py-20 bg-navy-dark">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-heading text-4xl md:text-5xl text-white mb-2">
              Latest News
            </h2>
            <div className="w-20 h-1 bg-gold"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col h-full bg-navy rounded-lg overflow-hidden border border-navy-light hover:border-gold/30 transition-colors"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-gold text-navy text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
                  {item.category}
                </div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-gold text-xs font-bold mb-3 tracking-widest uppercase">
                  {item.date}
                </div>
                <h3 className="font-heading text-2xl text-white mb-3 group-hover:text-gold transition-colors leading-tight">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow line-clamp-3">
                  {item.excerpt}
                </p>
                <a
                  href={`#news-${item.id}`}
                  className="inline-flex items-center text-white hover:text-gold font-bold uppercase tracking-wider text-sm transition-colors mt-auto"
                >
                  Read More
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
