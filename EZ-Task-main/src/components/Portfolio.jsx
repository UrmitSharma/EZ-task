import React, { useState } from 'react'

export default function Portfolio() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section id="portfolio" className="py-16 relative overflow-hidden min-h-screen flex items-center" style={{ backgroundColor: '#fef5f0' }}>
      {/* Mandala Background Pattern - Bottom Right */}
      <div 
        className="absolute bottom-0 right-0 opacity-15 z-0"
        style={{
          width: '600px',
          height: '600px',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='600' height='600' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23d4a574' stroke-width='1.5' opacity='0.7'%3E%3Ccircle cx='300' cy='300' r='280'/%3E%3Ccircle cx='300' cy='300' r='240'/%3E%3Ccircle cx='300' cy='300' r='200'/%3E%3Ccircle cx='300' cy='300' r='160'/%3E%3Ccircle cx='300' cy='300' r='120'/%3E%3Ccircle cx='300' cy='300' r='80'/%3E%3Ccircle cx='300' cy='300' r='40'/%3E%3Cpath d='M300 20 L300 580 M20 300 L580 300'/%3E%3Cpath d='M100 100 L500 500 M500 100 L100 500'/%3E%3Cpath d='M150 150 L450 450 M450 150 L150 450'/%3E%3Cpath d='M300 20 Q450 150 300 280 Q150 150 300 20'/%3E%3Cpath d='M300 280 Q450 410 300 540 Q150 410 300 280'/%3E%3Cpath d='M300 20 Q150 150 300 280 Q450 150 300 20'/%3E%3Cpath d='M300 280 Q150 410 300 540 Q450 410 300 280'/%3E%3Cpath d='M20 300 Q150 150 280 300 Q150 450 20 300'/%3E%3Cpath d='M280 300 Q410 150 540 300 Q410 450 280 300'/%3E%3Cpath d='M20 300 Q150 450 280 300 Q150 150 20 300'/%3E%3Cpath d='M280 300 Q410 450 540 300 Q410 150 280 300'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Vintage Camera Illustration - Left Side */}
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 opacity-20 z-0 hidden lg:block" style={{ width: '400px', height: '500px' }}>
        <svg viewBox="0 0 400 500" className="w-full h-full" style={{ color: '#d4a574' }}>
          {/* Camera Body */}
          <rect x="100" y="150" width="200" height="200" rx="10" fill="none" stroke="currentColor" strokeWidth="3" />
          <rect x="120" y="170" width="160" height="120" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
          
          {/* Lens */}
          <circle cx="200" cy="230" r="50" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="200" cy="230" r="35" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="200" cy="230" r="20" fill="currentColor" opacity="0.3" />
          
          {/* Viewfinder */}
          <rect x="140" y="80" width="120" height="60" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="200" y1="80" x2="200" y2="140" stroke="currentColor" strokeWidth="2" />
          
          {/* Tripod */}
          <line x1="200" y1="350" x2="200" y2="450" stroke="currentColor" strokeWidth="4" />
          <line x1="100" y1="450" x2="300" y2="450" stroke="currentColor" strokeWidth="3" />
          <line x1="120" y1="430" x2="280" y2="430" stroke="currentColor" strokeWidth="2" />
          
          {/* Camera Details */}
          <circle cx="250" cy="180" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="130" y="300" width="140" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16">
        {/* Title and Subtitle */}
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-4" style={{ color: '#2c3e50', fontFamily: 'serif, Georgia, Cambria' }}>
            The Highlight Reel
          </h2>
          <p className="text-xl md:text-2xl text-gray-700" style={{ fontFamily: 'serif, Georgia, Cambria' }}>
            Watch the magic we've captured.
          </p>
        </div>

        {/* Video Player with Film Strip Frame */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Film Strip Frame */}
            <div className="relative bg-black rounded-lg overflow-hidden" style={{ padding: '20px' }}>
              {/* Film Strip Perforations - Top */}
              <div className="absolute top-0 left-0 right-0 flex justify-between px-4" style={{ height: '20px' }}>
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-3 h-3 bg-gray-800 rounded-full" style={{ marginTop: '8px' }}></div>
                ))}
              </div>
              
              {/* Film Strip Perforations - Bottom */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4" style={{ height: '20px' }}>
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-3 h-3 bg-gray-800 rounded-full" style={{ marginBottom: '8px' }}></div>
                ))}
              </div>

              {/* Video Container */}
              <div className="relative bg-gray-900 rounded overflow-hidden" style={{ aspectRatio: '16/9', minHeight: '400px' }}>
                {/* Video Thumbnail/Background */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Background with warm gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50"></div>
                  
                  {/* Colorful lights in background - top */}
                  <div className="absolute top-8 left-[10%] w-20 h-20 bg-red-400 rounded-full opacity-70 blur-lg"></div>
                  <div className="absolute top-6 left-[25%] w-18 h-18 bg-blue-400 rounded-full opacity-70 blur-lg"></div>
                  <div className="absolute top-10 left-[40%] w-20 h-20 bg-yellow-400 rounded-full opacity-70 blur-lg"></div>
                  <div className="absolute top-8 left-[55%] w-18 h-18 bg-orange-400 rounded-full opacity-70 blur-lg"></div>
                  
                  {/* Blurred background people - middle */}
                  <div className="absolute bottom-32 left-[8%] w-24 h-36 bg-blue-500 opacity-40 blur-xl rounded-lg"></div>
                  <div className="absolute bottom-36 left-[20%] w-22 h-32 bg-blue-500 opacity-40 blur-xl rounded-lg"></div>
                  <div className="absolute bottom-34 left-[32%] w-23 h-34 bg-blue-500 opacity-40 blur-xl rounded-lg"></div>
                  
                  {/* Camera operator (left side) */}
                  <div className="absolute bottom-0 left-[5%] transform translate-y-2">
                    <div className="w-48 h-40 bg-gray-800 rounded-lg opacity-90 relative shadow-xl">
                      <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-24 h-20 bg-gray-900 rounded"></div>
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gray-700 rounded-full"></div>
                    </div>
                    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-20 h-24 bg-gray-800 rounded-t-lg"></div>
                  </div>
                  
                  {/* Woman in yellow (center) - most prominent */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -translate-y-4 z-10">
                    <div className="w-32 h-32 bg-yellow-300 rounded-full relative shadow-2xl">
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-yellow-400 rounded-full"></div>
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full"></div>
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gray-800 rounded-full"></div>
                    </div>
                    <div className="absolute top-28 left-1/2 transform -translate-x-1/2 w-40 h-48 bg-yellow-400 rounded-t-lg shadow-2xl"></div>
                  </div>
                  
                  {/* Sound person with boom mic (right side) */}
                  <div className="absolute bottom-0 right-[5%] transform translate-y-2">
                    <div className="w-40 h-36 bg-gray-800 rounded-lg opacity-90 relative shadow-xl">
                      <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-20 h-16 bg-gray-900 rounded"></div>
                      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-14 h-14 bg-gray-700 rounded-full"></div>
                    </div>
                    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-18 h-22 bg-gray-800 rounded-t-lg"></div>
                    {/* Boom mic */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1.5 h-32 bg-gray-700"></div>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gray-800 rounded-full"></div>
                  </div>
                </div>
                
                {/* Subtle overlay for better contrast */}
                <div className="absolute inset-0 bg-black bg-opacity-5"></div>

                {/* Navigation Arrow - Left */}
                <button 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-50 hover:bg-opacity-70 rounded-full p-3 transition-all"
                  aria-label="Previous video"
                >
                  <svg width="24" height="24" fill="none" stroke="white" strokeWidth="3" viewBox="0 0 24 24">
                    <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {/* Play Button */}
                {!isPlaying && (
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center z-20 bg-black bg-opacity-30 hover:bg-opacity-40 transition-all"
                    aria-label="Play video"
                  >
                    <div className="bg-red-600 hover:bg-red-700 rounded-full p-6 transition-all transform hover:scale-110">
                      <svg width="48" height="48" fill="white" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </button>
                )}

                {/* Navigation Arrow - Right */}
                <button 
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-50 hover:bg-opacity-70 rounded-full p-3 transition-all"
                  aria-label="Next video"
                >
                  <svg width="24" height="24" fill="none" stroke="white" strokeWidth="3" viewBox="0 0 24 24">
                    <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              {/* Film Strip Gradient Overlay */}
              <div 
                className="absolute top-0 left-0 right-0 h-20 pointer-events-none"
                style={{
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 100%)',
                }}
              ></div>
              <div 
                className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 100%)',
                }}
              ></div>
            </div>
          </div>

          {/* Video Thumbnails/Controls (Optional) */}
          <div className="mt-8 flex justify-center gap-4">
            <div className="w-20 h-12 bg-gray-300 rounded cursor-pointer hover:opacity-80 transition-opacity"></div>
            <div className="w-20 h-12 bg-gray-400 rounded cursor-pointer hover:opacity-80 transition-opacity border-2 border-gray-600"></div>
            <div className="w-20 h-12 bg-gray-300 rounded cursor-pointer hover:opacity-80 transition-opacity"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

