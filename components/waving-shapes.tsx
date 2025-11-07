"use client"

export function WavingShapes() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top left pink shape */}
      <div className="absolute -top-20 -left-20 w-96 h-96 opacity-40">
        <svg viewBox="0 0 400 400" className="w-full h-full animate-wave-slow">
          <path
            d="M100,200 Q150,100 250,150 T400,200 T400,400 L0,400 L0,200 Z"
            fill="url(#gradient1)"
            className="animate-morph"
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#ffc0cb", stopOpacity: 0.6 }} />
              <stop offset="50%" style={{ stopColor: "#ffb6c1", stopOpacity: 0.4 }} />
              <stop offset="100%" style={{ stopColor: "#ffd4e5", stopOpacity: 0.3 }} />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Bottom left large wavy shape */}
      <div className="absolute -bottom-32 -left-32 w-[600px] h-[600px] opacity-50">
        <svg viewBox="0 0 600 600" className="w-full h-full animate-wave">
          <path
            d="M0,300 Q100,250 200,300 T400,300 Q500,250 600,300 L600,600 L0,600 Z"
            fill="url(#gradient2)"
            className="animate-morph-slow"
          />
          <defs>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#ffc0cb", stopOpacity: 0.7 }} />
              <stop offset="50%" style={{ stopColor: "#ffb6c1", stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: "#ffd4e5", stopOpacity: 0.4 }} />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Right side flowing shape */}
      <div className="absolute top-40 -right-20 w-80 h-96 opacity-35">
        <svg viewBox="0 0 300 400" className="w-full h-full animate-wave-reverse">
          <path
            d="M300,0 Q250,100 300,200 T300,400 L0,400 Q50,300 0,200 T0,0 Z"
            fill="url(#gradient3)"
            className="animate-morph-reverse"
          />
          <defs>
            <linearGradient id="gradient3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#f8e8f0", stopOpacity: 0.5 }} />
              <stop offset="50%" style={{ stopColor: "#ffc0cb", stopOpacity: 0.6 }} />
              <stop offset="100%" style={{ stopColor: "#ffb6c1", stopOpacity: 0.4 }} />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}
