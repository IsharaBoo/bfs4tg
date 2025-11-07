"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export function RolledLetter() {
  const [isUnrolled, setIsUnrolled] = useState(false)
  const router = useRouter()

  return (
    <div className="relative flex items-start justify-center min-h-[700px] pt-8">
      <div className="relative perspective-1000">
        {/* Rolled letter scroll */}
        <div
          className={`relative transition-all duration-1000 ease-in-out ${isUnrolled ? "scale-100" : "scale-100"}`}
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          <div
            onClick={() => !isUnrolled && setIsUnrolled(true)}
            className={`relative bg-gradient-to-br from-[#f5e6d3] via-[#f9f0e3] to-[#f0e0c8] shadow-2xl transition-all duration-500 ${
              isUnrolled
                ? "w-[90vw] max-w-4xl h-auto p-8 md:p-12 rounded-lg shadow-[0_0_30px_rgba(218,165,32,0.3),0_0_60px_rgba(255,215,0,0.2)] animate-gold-shimmer"
                : "w-[380px] h-[500px] rounded-2xl shadow-xl border-4 border-amber-200/50 cursor-pointer hover:scale-110 hover:shadow-2xl shadow-[0_0_20px_rgba(218,165,32,0.4),0_0_40px_rgba(255,215,0,0.2)] animate-gold-border-glow"
            }`}
            style={{
              transformOrigin: "center center",
              transform: isUnrolled ? "rotateX(0deg)" : "rotateX(5deg)",
            }}
          >
            {/* Rolled/Envelope state */}
            {!isUnrolled && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                {/* Envelope flap decoration */}
                <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-amber-100/50 to-transparent rounded-t-2xl" />

                {/* Decorative lines like vintage paper */}
                <div className="absolute inset-4 opacity-10">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="w-full h-px bg-amber-800 my-4" />
                  ))}
                </div>

                {/* Decorative corners */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-amber-400/40 rounded-tl-lg" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-amber-400/40 rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-amber-400/40 rounded-bl-lg" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-amber-400/40 rounded-br-lg" />

                {/* Center text */}
                <div className="relative z-10 text-center space-y-4">
                  <p className="text-amber-900/60 font-serif text-sm italic">A Letter For You</p>
                  <div className="text-4xl">💌</div>
                  <p className="text-amber-900/60 font-serif text-xs">From Your Best Friend</p>
                </div>

                {/* Wax seal at bottom */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-red-500 via-red-600 to-red-700 shadow-lg flex items-center justify-center border-4 border-red-800/30">
                  <span className="text-3xl">🎀</span>
                </div>
              </div>
            )}

            {/* Unrolled content */}
            {isUnrolled && (
              <div className="space-y-6 text-center animate-fade-in font-serif leading-relaxed text-gray-800">
                <div className="flex items-center justify-center gap-2 mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold">TO MY BEST FRIEND,</h2>
                  <span className="text-3xl">🎀</span>
                </div>

                <div className="space-y-4 text-sm md:text-base px-2">
                  <p>I don't know where to start and where to end well, I hope it never ends.</p>

                  <p>First, let me say how thankful I am to the universe for bringing us together.</p>

                  <p>
                    What we have is something truly special something I've seen people beg for and I'll never take it
                    for granted.
                  </p>

                  <p>I'll forever love u, and forever cherish u and ur love. 💫</p>

                  <p>
                    The main reason I wanted to build something like this is because I wanted to give u a piece of me
                  </p>

                  <p>something u can look at whenever u're having a hard time.</p>

                  <p>U are my special girl forever, and don't u ever forget that. 🤍</p>

                  <p>Not gonna say a bunch</p>

                  <p>"website eka hamadama thibbila meeka dkla mt lajja hithei." 😅</p>

                  <p>So one last thing: never doubt our friendship.</p>

                  <p>And if u ever get mad at me or feel disappointed because yeah, I know I piss u off sometimes</p>

                  <p>just come here and look at us.</p>

                  <p className="text-lg md:text-xl font-bold mt-8">
                    I love u, and I'll keep loving u forever and ever. 🌙💖
                  </p>
                </div>

                <div className="flex items-center justify-center gap-8 mt-12 opacity-70">
                  <div className="w-16 h-16">
                    <svg viewBox="0 0 100 100" className="text-amber-700">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
                      <text x="50" y="60" textAnchor="middle" className="text-2xl">
                        🗼
                      </text>
                    </svg>
                  </div>
                  <div className="text-4xl">✨</div>
                </div>
              </div>
            )}
          </div>

          {isUnrolled && (
            <button
              onClick={() => router.push("/")}
              className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center font-bold text-xl"
              aria-label="Back to home"
            >
              ✕
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
