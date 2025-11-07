"use client"

import { useEffect, useState } from "react"
import { RolledLetter } from "@/components/rolled-letter"

export default function LetterPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute top-40 right-20 w-40 h-40 bg-yellow-200/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute bottom-20 left-1/4 w-48 h-48 bg-pink-300/20 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-40 right-1/3 w-36 h-36 bg-yellow-300/15 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-200/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <main
        className={`relative z-10 w-full max-w-6xl mx-auto px-4 py-8 transition-opacity duration-1000 ${mounted ? "opacity-100" : "opacity-0"}`}
      >
        <RolledLetter />
      </main>
    </div>
  )
}
