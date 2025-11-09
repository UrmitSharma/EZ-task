import React from 'react'

export default function Stories() {
  return (
    <section id="stories" className="py-16 relative overflow-hidden min-h-screen flex items-center" style={{ backgroundColor: '#fef5f0' }}>
      {/* Mandala Background Pattern - Full Coverage */}
      <div 
        className="absolute inset-0 opacity-20 z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='1400' height='1400' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23d4a574' stroke-width='1.5' opacity='0.7'%3E%3Ccircle cx='700' cy='700' r='650'/%3E%3Ccircle cx='700' cy='700' r='570'/%3E%3Ccircle cx='700' cy='700' r='490'/%3E%3Ccircle cx='700' cy='700' r='410'/%3E%3Ccircle cx='700' cy='700' r='330'/%3E%3Ccircle cx='700' cy='700' r='250'/%3E%3Ccircle cx='700' cy='700' r='170'/%3E%3Ccircle cx='700' cy='700' r='90'/%3E%3Ccircle cx='700' cy='700' r='40'/%3E%3Cpath d='M700 50 L700 1350 M50 700 L1350 700'/%3E%3Cpath d='M200 200 L1200 1200 M1200 200 L200 1200'/%3E%3Cpath d='M350 350 L1050 1050 M1050 350 L350 1050'/%3E%3Cpath d='M500 500 L900 900 M900 500 L500 900'/%3E%3Cpath d='M700 50 Q900 250 700 450 Q500 250 700 50'/%3E%3Cpath d='M700 450 Q900 650 700 850 Q500 650 700 450'/%3E%3Cpath d='M700 850 Q900 1050 700 1250 Q500 1050 700 850'/%3E%3Cpath d='M700 1250 Q900 1350 700 1350 Q500 1350 700 1250'/%3E%3Cpath d='M700 50 Q500 250 700 450 Q900 250 700 50'/%3E%3Cpath d='M700 450 Q500 650 700 850 Q900 650 700 450'/%3E%3Cpath d='M700 850 Q500 1050 700 1250 Q900 1050 700 850'/%3E%3Cpath d='M700 1250 Q500 1350 700 1350 Q900 1350 700 1250'/%3E%3Cpath d='M50 700 Q250 500 450 700 Q250 900 50 700'/%3E%3Cpath d='M450 700 Q650 500 850 700 Q650 900 450 700'/%3E%3Cpath d='M850 700 Q1050 500 1250 700 Q1050 900 850 700'/%3E%3Cpath d='M1250 700 Q1350 900 1350 700 Q1350 500 1250 700'/%3E%3Cpath d='M50 700 Q250 900 450 700 Q250 500 50 700'/%3E%3Cpath d='M450 700 Q650 900 850 700 Q650 500 450 700'/%3E%3Cpath d='M850 700 Q1050 900 1250 700 Q1050 500 850 700'/%3E%3Cpath d='M1250 700 Q1350 500 1350 700 Q1350 900 1250 700'/%3E%3Cpath d='M700 150 Q800 350 700 550 Q600 350 700 150'/%3E%3Cpath d='M700 550 Q800 750 700 950 Q600 750 700 550'/%3E%3Cpath d='M700 950 Q800 1150 700 1250 Q600 1150 700 950'/%3E%3Cpath d='M150 700 Q350 800 550 700 Q350 600 150 700'/%3E%3Cpath d='M550 700 Q750 800 950 700 Q750 600 550 700'/%3E%3Cpath d='M950 700 Q1150 800 1250 700 Q1150 600 950 700'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#2c3e50', fontFamily: 'cursive, serif' }}>
            Their Stories
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Take a closer look at the stories we bring to life
          </p>
        </div>

        {/* Sticky Note */}
        <div className="max-w-md mx-auto mb-12 relative">
          <div className="bg-yellow-300 p-6 rounded shadow-lg transform rotate-2 relative" style={{ 
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}>
            {/* Paperclip */}
            <div className="absolute -top-1 right-6">
              <svg width="20" height="30" viewBox="0 0 20 30" fill="none" className="text-gray-400">
                <path d="M6 2C4.5 2 3 3 3 4.5V18C3 19.5 4 20.5 5.5 20.5C7 20.5 8 19.5 8 18V7C8 6.5 8.5 6 9 6C9.5 6 10 6.5 10 7V18C10 21 7.5 23.5 4.5 23.5C1.5 23.5 -1 21 -1 18V4.5C-1 3 -0.5 2 1 2H6Z" 
                      fill="currentColor" opacity="0.8"/>
              </svg>
            </div>
            <p className="text-gray-800 text-sm md:text-base leading-relaxed" style={{ fontFamily: 'serif' }}>
              Some craft films. Some build brands. Some curate art. We bring it all together - a collective of storytellers driven by one belief: every project deserves to be more than just a message; it should become a masterpiece. From first spark to final frame, from raw ideas to timeless visuals - we shape stories that stay with you.
            </p>
          </div>
        </div>

        {/* Silhouettes Section */}
        <div className="relative py-12">
          <div className="flex justify-center items-center flex-wrap gap-8 mb-12">
            {/* Film Makers */}
            <div className="text-center">
              <div className="mb-4">
                <p className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#2c3e50', fontFamily: 'cursive, serif' }}>
                  Film Makers
                </p>
                <svg width="24" height="24" className="mx-auto" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#d4a574' }}>
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <div className="flex gap-4 justify-center">
                <div className="w-16 h-24 bg-blue-900 rounded-t-full"></div>
                <div className="w-16 h-20 bg-blue-900 rounded-t-full mt-4"></div>
              </div>
            </div>

            {/* Art Curators */}
            <div className="text-center">
              <div className="mb-4">
                <p className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#2c3e50', fontFamily: 'cursive, serif' }}>
                  Art Curators
                </p>
                <svg width="24" height="24" className="mx-auto" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#d4a574' }}>
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
              <div className="flex gap-4 justify-center">
                <div className="w-16 h-28 bg-blue-900 rounded-t-full"></div>
              </div>
            </div>

            {/* Branding Experts */}
            <div className="text-center">
              <div className="mb-4">
                <p className="text-2xl md:text-3xl font-bold mb-2" style={{ color: '#2c3e50', fontFamily: 'cursive, serif' }}>
                  Branding Experts
                </p>
                <svg width="24" height="24" className="mx-auto transform rotate-180" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#d4a574' }}>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
              <div className="flex gap-4 justify-center">
                <div className="w-16 h-20 bg-blue-900 rounded-t-full mt-2"></div>
                <div className="w-16 h-28 bg-blue-900 rounded-t-full"></div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <p className="text-xl md:text-2xl text-gray-700 mb-6">
              Take a closer look at the stories we bring to life.
            </p>
            <a 
              href="#portfolio" 
              className="inline-block bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-colors shadow-md"
            >
              View Portfolio
            </a>
          </div>
        </div>

        {/* India Gate Illustration */}
        <div className="mt-16 flex justify-start">
          <div className="relative" style={{ width: '200px', height: '150px' }}>
            <svg viewBox="0 0 200 150" className="w-full h-full">
              {/* Base */}
              <rect x="50" y="120" width="100" height="10" fill="#d4a574" opacity="0.3" />
              {/* Main Arch */}
              <path d="M60 120 L60 60 Q60 40 80 40 Q100 40 120 40 Q140 40 140 60 L140 120" 
                    stroke="#d4a574" strokeWidth="3" fill="none" />
              <path d="M80 120 L80 70 Q80 60 90 60 Q100 60 110 60 Q120 60 120 70 L120 120" 
                    stroke="#d4a574" strokeWidth="2" fill="none" />
              {/* Top Structure */}
              <rect x="85" y="30" width="30" height="15" fill="#d4a574" opacity="0.5" />
              <path d="M85 30 L100 15 L115 30" stroke="#d4a574" strokeWidth="2" fill="none" />
              {/* Side Structures */}
              <rect x="40" y="80" width="20" height="40" fill="#d4a574" opacity="0.2" />
              <rect x="140" y="80" width="20" height="40" fill="#d4a574" opacity="0.2" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

