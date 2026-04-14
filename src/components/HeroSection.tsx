import React from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover object-center"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/50 to-navy-dark"></div>
        <div className="absolute inset-0 bg-black/30 mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 text-center mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <img
            src="/logo.png"
            alt="Friends of Rugby BC Logo"
            className="w-24 h-24 md:w-32 md:h-32 object-contain mx-auto mb-6"
          />
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-white mb-4 drop-shadow-lg">
            FRIENDS OF <span className="text-gold">RUGBY BC</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <p className="text-xl md:text-3xl font-light text-gray-200 mb-4 tracking-wide uppercase">
            Developing <span className="font-bold text-white">Youth Rugby</span> in{' '}
            <span className="font-bold text-white">British Columbia</span>
          </p>
          <p className="text-base md:text-lg text-gray-300 max-w-3xl mx-auto mb-10">
            A non-profit society initiated by ex-rugby players dedicated to assisting youth rugby
            development through bursaries, scholarships, financial assistance, coach and referee
            development, and clinics.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#apply"
            className="w-full sm:w-auto bg-gold hover:bg-gold-light text-navy font-bold py-4 px-8 rounded transition-all transform hover:-translate-y-1 uppercase tracking-wider text-lg"
          >
            Apply for Scholarship
          </a>
          <a
            href="#programs"
            className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white border-2 border-gold font-bold py-4 px-8 rounded transition-all transform hover:-translate-y-1 uppercase tracking-wider text-lg"
          >
            Our Programs
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <a
          href="#stats"
          className="text-white/50 hover:text-gold transition-colors flex flex-col items-center"
        >
          <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  )
}
