import React from 'react'
import { MapPin, Mail, Globe } from 'lucide-react'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="bg-[#030a14] pt-20 pb-10 border-t border-navy-light">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Organization Info */}
          <div>
            <a href="#" className="flex items-center gap-3 mb-6">
              <img
                src="/logo.png"
                alt="Friends of Rugby BC"
                className="w-8 h-8 object-contain"
              />
              <span className="font-heading text-2xl tracking-wider text-white pt-1">
                FRIENDS OF <span className="text-gold">RUGBY BC</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              A non-profit society initiated by ex-rugby players who played club, rep, and
              national level in Canada. Our primary objective is to assist youth rugby
              development in British Columbia.
            </p>
            <div className="space-y-3">
              <div className="flex items-start text-gray-400 text-sm">
                <MapPin className="w-5 h-5 mr-3 text-gold shrink-0" />
                <span>British Columbia, Canada</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <Globe className="w-5 h-5 mr-3 text-gold shrink-0" />
                <a
                  href="https://friendsofrugbybc.ca"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  friendsofrugbybc.ca
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading text-xl text-white mb-6 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Scholarships', href: '#scholarships' },
                { label: 'Our Programs', href: '#programs' },
                { label: 'Latest News', href: '#news' },
                { label: 'Our Sponsors', href: '#sponsors' },
                { label: 'Apply Now', href: '#apply' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-gold transition-colors text-sm flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-gold rounded-full mr-2"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social & Follow */}
          <div>
            <h4 className="font-heading text-xl text-white mb-6 uppercase tracking-wider">
              Follow Us
            </h4>
            <div className="flex gap-4 mb-8">
              <a
                href="https://www.instagram.com/friendsofrugby_bc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white hover:bg-gold hover:text-navy transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>

            <h4 className="font-heading text-xl text-white mb-4 uppercase tracking-wider">
              Get Involved
            </h4>
            <a
              href="#apply"
              className="inline-block bg-transparent border border-gold text-gold hover:bg-gold hover:text-navy font-bold py-2 px-6 rounded transition-colors uppercase tracking-wider text-sm"
            >
              Apply for Scholarship
            </a>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="font-heading text-xl text-white mb-6 uppercase tracking-wider">
              Contact
            </h4>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Interested in sponsoring, volunteering, or learning more about Friends of Rugby BC?
              We'd love to hear from you.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-gray-400 text-sm">
                <Mail className="w-5 h-5 mr-3 text-gold shrink-0" />
                <a
                  href="mailto:info@friendsofrugbybc.ca"
                  className="hover:text-gold transition-colors"
                >
                  info@friendsofrugbybc.ca
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Friends of Rugby BC. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gold transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
