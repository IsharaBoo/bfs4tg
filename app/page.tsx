"use client"

import { useState } from "react"
import { NavButton } from "@/components/nav-button"

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const friendshipPhotos = [
    "/friend-photo-1.jpg",
    "/friend-photo-2.jpg",
    "/friend-photo-3.jpg",
    "/friend-photo-4.jpg",
    "/bw-friends-hug.jpg",
  ]

  return (
    <div className="relative min-h-screen overflow-hidden bg-black flex items-center">
      <nav className="fixed top-4 right-4 md:top-6 md:right-8 z-50 flex items-center gap-3 md:gap-4">
        <NavButton
          icon={
            <svg className="w-7 h-7 text-rose-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
          }
          label="Home"
          href="/"
        />
        <NavButton
          icon={
            <svg className="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
              />
            </svg>
          }
          label="Journey"
          href="/journey"
        />
        <NavButton
          icon={
            <svg className="w-7 h-7 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          }
          label="Music"
          href="/music"
        />
        <NavButton
          icon={
            <svg className="w-7 h-7 text-red-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          }
          label="Letter"
          href="/letter"
        />
      </nav>

      <div className="fixed right-32 md:right-48 bottom-24 md:bottom-32 z-30" style={{ transform: "rotate(-15deg)" }}>
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Blue%20and%20Red%20Illustration%20Home%20Page%20Website%20Prototype%20%283%29-XgGc4p4GSLfUWWaPndNtjtak4RjHaH.png"
          alt="Kiss mark"
          className="w-64 md:w-80 lg:w-96 filter drop-shadow-[0_10px_40px_rgba(139,69,94,0.6)]"
        />
      </div>

      <div className="fixed left-8 md:left-16 top-1/2 -translate-y-1/2 z-40 group cursor-pointer">
        <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-black text-white leading-none tracking-tighter transition-all duration-500 ease-out group-hover:scale-105 group-hover:text-rose-300 group-hover:drop-shadow-[0_0_30px_rgba(251,113,133,0.6)]">
          YOU
          <br />
          AND
          <br />
          ME
        </h1>

        {/* Sparkles on hover */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-pink-300 rounded-full animate-float-sparkle"
              style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center p-8"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={selectedImage || "/placeholder.svg"}
              alt="Full size"
              className="w-full h-full object-contain rounded-3xl grayscale"
            />
            <button
              className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm text-white rounded-full w-12 h-12 flex items-center justify-center hover:bg-white/20 transition-all"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float-sparkle {
          0% {
            transform: translateY(0) scale(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-50px) scale(1);
            opacity: 0;
          }
        }
        .animate-float-sparkle {
          animation: float-sparkle 2s ease-out infinite;
        }
      `}</style>
    </div>
  )
}
