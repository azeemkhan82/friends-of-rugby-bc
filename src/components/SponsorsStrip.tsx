import React from 'react'

export function SponsorsStrip() {
  const sponsors = [
    { name: 'Onni Group', logo: '/sponsors/onni-group.png' },
    { name: 'Ace Wood Products', logo: '/sponsors/ace-wood-products.png' },
    { name: "Anducci's", logo: '/sponsors/anduccis.png' },
    { name: 'Helijet', logo: '/sponsors/helijet.jpg' },
    { name: 'JQ Mechanical', logo: '/sponsors/jq-mechanical.png' },
    { name: 'Langara Fishing Lodge', logo: '/sponsors/langara-fishing-lodge.png' },
    { name: 'Loden Hotel', logo: '/sponsors/loden-hotel.jpg' },
    { name: 'Capo and the Spritz', logo: '/sponsors/capo-and-the-spritz.png' },
    { name: 'NOOK', logo: '/sponsors/nook.png' },
    { name: 'OPUS Vancouver', logo: '/sponsors/opus-vancouver.png' },
    { name: 'Peter & Joanne Brown', logo: '/sponsors/peter-joanne-brown.png' },
    { name: 'Strand', logo: '/sponsors/strand.png' },
    { name: 'TBB', logo: '/sponsors/tbb.png' },
    { name: 'X-treme Rugby Wear', logo: '/sponsors/x-treme-rugby-wear.png' },
  ]

  return (
    <section id="sponsors" className="py-16 bg-white border-y border-gray-200">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <h3 className="font-heading text-3xl text-navy uppercase tracking-wider mb-2">
            Proudly Supported By
          </h3>
          <p className="text-gray-500 text-sm">
            Thank you to our generous sponsors who make youth rugby development possible in BC.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 items-center justify-items-center">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor.name}
              className="w-full h-24 bg-gray-50 rounded-lg flex items-center justify-center p-4 hover:bg-gray-100 transition-colors duration-300 border border-gray-200"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="max-h-16 max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
