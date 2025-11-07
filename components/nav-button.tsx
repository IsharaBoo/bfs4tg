"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"

interface NavButtonProps {
  icon: React.ReactNode
  label: string
  href: string
}

export function NavButton({ icon, label, href }: NavButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setMousePosition({ x, y })
  }

  return (
    <Link
      href={href}
      className="relative group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      aria-label={label}
    >
      <div className="relative">
        <div
          className={`
          w-14 h-14 md:w-16 md:h-16 
          rounded-2xl 
          bg-gradient-to-br from-white/80 to-pink-50/70
          backdrop-blur-md
          border border-white/40
          shadow-lg
          flex items-center justify-center 
          transition-all duration-500 
          relative overflow-hidden
          ${isHovered ? "scale-110 shadow-2xl border-amber-200/60" : "scale-100"}
        `}
        >
          {/* Inner glitter effect on hover */}
          {isHovered && (
            <>
              <div
                className="absolute inset-0 rounded-2xl transition-opacity duration-300"
                style={{
                  background: `radial-gradient(
                    150px circle at ${mousePosition.x}% ${mousePosition.y}%,
                    rgba(218, 165, 32, 0.4) 0%,
                    rgba(255, 215, 0, 0.3) 20%,
                    rgba(251, 191, 36, 0.2) 40%,
                    transparent 70%
                  )`,
                  animation: "shimmer 2s infinite",
                }}
              />

              {/* Animated gold sparkles */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-amber-400 rounded-full animate-sparkle-float"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                      boxShadow: "0 0 6px rgba(251, 191, 36, 0.8)",
                    }}
                  />
                ))}
              </div>
            </>
          )}

          {/* Icon container */}
          <div className={`relative z-10 transition-all duration-500 ${isHovered ? "scale-110 brightness-110" : ""}`}>
            {icon}
          </div>
        </div>
      </div>
    </Link>
  )
}
