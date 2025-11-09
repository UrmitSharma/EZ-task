import React from 'react'

export default function About() {
  return (
    <section id="about" className="py-16 relative overflow-hidden min-h-screen flex items-center" style={{ backgroundColor: '#fef5f0' }}>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16">
        {/* About Us Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#2c3e50' }}>
            About Us
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            <div>
              <h3 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#2c3e50', fontFamily: 'serif, Georgia, Cambria' }}>
                A montage of familiar faces and names.
              </h3>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8" style={{ fontFamily: 'sans-serif' }}>
                Some stories come from the biggest names. Others begin with bold, rising voices. We've been fortunate to walk alongside both - listening, creating, and building stories that matter.
              </p>
            </div>

            {/* Statistics - Sticky Note Style */}
            <div className="flex flex-wrap gap-6 mt-12">
              <div className="bg-yellow-100 p-6 rounded shadow-md transform rotate-2" style={{ minWidth: '140px', backgroundColor: '#fef9e7' }}>
                <div className="text-5xl font-bold mb-2" style={{ color: '#2c3e50' }}>85+</div>
                <div className="text-sm font-medium" style={{ color: '#2c3e50' }}>Projects</div>
              </div>
              <div className="bg-yellow-100 p-6 rounded shadow-md transform -rotate-1" style={{ minWidth: '140px', backgroundColor: '#fef9e7' }}>
                <div className="text-5xl font-bold mb-2" style={{ color: '#2c3e50' }}>50+</div>
                <div className="text-sm font-medium" style={{ color: '#2c3e50' }}>Happy Clients</div>
              </div>
              <div className="bg-yellow-100 p-6 rounded shadow-md transform rotate-1" style={{ minWidth: '140px', backgroundColor: '#fef9e7' }}>
                <div className="text-5xl font-bold mb-2" style={{ color: '#2c3e50' }}>10+</div>
                <div className="text-sm font-medium" style={{ color: '#2c3e50' }}>Experts Team</div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="relative">
            {/* Calligraphic Statement */}
            <div className="mb-12">
              <p 
                className="text-3xl md:text-4xl leading-relaxed"
                style={{ 
                  color: '#1e3a5f',
                  fontFamily: 'cursive, "Brush Script MT", "Lucida Handwriting", serif',
                  fontStyle: 'italic',
                  lineHeight: '1.6'
                }}
              >
                Every project is more than just a brief - it's a new chapter waiting to be written. Together, we've crafted tales that inspire, connect, and endure.
              </p>
            </div>

            {/* Brand Names - Scattered */}
            <div className="relative" style={{ minHeight: '350px', marginTop: '2rem' }}>
              <div 
                className="absolute top-0 left-0 text-3xl font-bold transform rotate-6 opacity-60"
                style={{ color: '#d4a574', fontFamily: 'sans-serif' }}
              >
                Coca-Cola
              </div>
              <div 
                className="absolute top-20 right-8 text-4xl font-bold transform -rotate-12 opacity-80"
                style={{ color: '#d4a574', fontFamily: 'sans-serif' }}
              >
                TED
              </div>
              <div 
                className="absolute top-40 left-12 text-2xl font-semibold transform rotate-3 opacity-50"
                style={{ color: '#d4a574', fontFamily: 'sans-serif' }}
              >
                ARTON
              </div>
              <div 
                className="absolute bottom-32 right-16 text-xl font-medium transform -rotate-6 opacity-70"
                style={{ color: '#d4a574', fontFamily: 'sans-serif' }}
              >
                DF Design Fra
              </div>
              <div 
                className="absolute bottom-12 left-20 text-2xl font-bold transform rotate-12 opacity-60"
                style={{ color: '#d4a574', fontFamily: 'sans-serif' }}
              >
                Serve
              </div>
              <div 
                className="absolute top-56 right-4 text-3xl font-bold transform -rotate-90 opacity-40"
                style={{ color: '#d4a574', fontFamily: 'sans-serif' }}
              >
                TED
              </div>
            </div>

            {/* Mountains Illustration - Bottom Right */}
            <div className="absolute bottom-0 right-0" style={{ width: '280px', height: '200px', opacity: 0.7 }}>
              <svg viewBox="0 0 280 200" className="w-full h-full">
                {/* Sun */}
                <circle cx="220" cy="35" r="28" fill="#d4a574" opacity="0.4" />
                <path d="M220 5 L220 12 M220 58 L220 65 M192 35 L185 35 M255 35 L262 35 M202 18 L198 14 M238 18 L242 14 M202 52 L198 56 M238 52 L242 56" 
                      stroke="#d4a574" strokeWidth="2" opacity="0.6" />
                
                {/* Mountains */}
                <path d="M0 200 L70 90 L140 130 L200 70 L280 200 Z" 
                      fill="#1e3a5f" opacity="0.7" />
                <path d="M50 200 L90 110 L140 150 L180 90 L220 150 L280 200 Z" 
                      fill="#1e3a5f" opacity="0.5" />
                
                {/* Pine Trees */}
                <path d="M35 200 L35 155 L24 155 L40 130 L56 155 L45 155 L45 200 Z" 
                      fill="#2c5530" opacity="0.8" />
                <path d="M80 200 L80 165 L68 165 L85 140 L102 165 L90 165 L90 200 Z" 
                      fill="#2c5530" opacity="0.8" />
                <path d="M170 200 L170 175 L158 175 L175 155 L192 175 L180 175 L180 200 Z" 
                      fill="#2c5530" opacity="0.8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


