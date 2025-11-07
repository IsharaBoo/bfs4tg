"use client"

import { useEffect, useState } from "react"

export default function StringLights() {
  const [lights, setLights] = useState<boolean[]>([])
  const numLights = 20

  useEffect(() => {
    // Initialize all lights as on
    setLights(Array(numLights).fill(true))

    // Create twinkling effect
    const interval = setInterval(() => {
      setLights(
        (prev) => prev.map(() => Math.random() > 0.3), // 70% chance to be on
      )
    }, 800)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none z-30 overflow-visible">
      {/* String/wire */}
      <svg className="w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M 0,40 Q 150,20 300,40 T 600,40 T 900,40 T 1200,40" stroke="#8B7355" strokeWidth="2" fill="none" />
      </svg>

      {/* Star lights */}
      <div className="absolute top-0 left-0 w-full h-full">
        {Array.from({ length: numLights }).map((_, i) => {
          const x = (i / (numLights - 1)) * 100
          const y = 30 + Math.sin((i / numLights) * Math.PI * 2) * 10

          return (
            <div
              key={i}
              className="absolute transition-all duration-300"
              style={{
                left: `${x}%`,
                top: `${y}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {/* Star bulb */}
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                className={`transition-all duration-500 ${
                  lights[i] ? "opacity-100 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]" : "opacity-40"
                }`}
              >
                {/* Star shape */}
                <path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill={lights[i] ? "#EAB308" : "#A16207"}
                  stroke="#92400E"
                  strokeWidth="1"
                />
                {/* Glow effect when on */}
                {lights[i] && (
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    fill="#FDE047"
                    opacity="0.6"
                  />
                )}
              </svg>

              {/* Light glow */}
              {lights[i] && (
                <div className="absolute inset-0 -z-10">
                  <div className="w-8 h-8 bg-yellow-300/50 rounded-full blur-md animate-pulse" />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
