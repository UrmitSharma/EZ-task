import React from 'react'
export default function Hero() {
  return (
    <section id="home" className="pt-20 pb-16 relative overflow-hidden min-h-screen flex items-center" style={{ backgroundColor: '#fef5f0' }}>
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
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ color: '#2c3e50' }}>
            Welcome to EZ Labs
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" style={{ color: '#5a5a5a' }}>
            We create innovative solutions for modern businesses. Our team of experts is dedicated to delivering high-quality products and services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
              Get Started
            </a>
            <a href="#about" className="border-2 border-orange-500 text-orange-500 px-8 py-3 rounded-lg font-semibold hover:bg-orange-500 hover:text-white transition-colors">
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

