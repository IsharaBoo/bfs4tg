"use client"

import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function MusicLightSwitchPage() {
  const router = useRouter()
  const [isHovered, setIsHovered] = useState(false)
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([])

  // Add sparkles around the switch
  useEffect(() => {
    if (isHovered) {
      const interval = setInterval(() => {
        const newSparkle = {
          id: Date.now() + Math.random(),
          x: Math.random() * 100 - 50,
          y: Math.random() * 100 - 50,
        }
        setSparkles((prev) => [...prev.slice(-20), newSparkle])
      }, 100)
      return () => clearInterval(interval)
    }
  }, [isHovered])

  const handleSwitchClick = () => {
    // Add flash effect then redirect
    document.body.style.transition = "background-color 0.3s"
    document.body.style.backgroundColor = "#ffffff"
    setTimeout(() => {
      router.push("/music/collection")
    }, 300)
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute inset-0 bg-gradient-radial from-gray-900 via-black to-black opacity-50" />

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Light switch */}
        <div className="relative">
          {/* Sparkles */}
          {sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="absolute w-1 h-1 bg-yellow-300 rounded-full animate-sparkle-fade"
              style={{
                left: `calc(50% + ${sparkle.x}px)`,
                top: `calc(50% + ${sparkle.y}px)`,
                boxShadow: "0 0 4px 2px rgba(253, 224, 71, 0.6)",
              }}
            />
          ))}

          {/* Switch plate */}
          <div className="relative w-32 h-48 bg-gradient-to-b from-gray-100 to-gray-200 rounded-lg shadow-2xl p-4 flex items-center justify-center">
            {/* Glow effect when hovered */}
            {isHovered && <div className="absolute inset-0 bg-yellow-300/20 rounded-lg animate-pulse" />}

            {/* Switch button */}
            <button
              onClick={handleSwitchClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative w-16 h-28 bg-gradient-to-b from-gray-300 to-gray-400 rounded-md shadow-inner hover:from-yellow-200 hover:to-yellow-300 transition-all duration-300 cursor-pointer group"
              aria-label="Turn on the light"
            >
              {/* Switch toggle */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-12 bg-gradient-to-b from-gray-400 to-gray-500 group-hover:from-yellow-300 group-hover:to-yellow-400 rounded-sm shadow-md transition-all duration-300">
                <div className="w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-sm" />
              </div>

              {/* Screws */}
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gray-600 rounded-full" />
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gray-600 rounded-full" />
            </button>
          </div>

          {/* Glow ring */}
          {isHovered && (
            <div className="absolute inset-0 -m-4 rounded-full border-2 border-yellow-300/50 animate-ping" />
          )}
        </div>

        {/* Hint text */}
        <p className="text-white/50 font-serif text-sm italic">Click the switch</p>
      </div>

      <style jsx>{`
        @keyframes sparkle-fade {
          0% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0);
          }
        }
        .animate-sparkle-fade {
          animation: sparkle-fade 1s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
