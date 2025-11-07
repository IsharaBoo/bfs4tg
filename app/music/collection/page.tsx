"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import StringLights from "@/components/string-lights"

interface Song {
  id: number
  title: string
  thumbnail: string
  link: string
}

const songs: Song[] = [
  {
    id: 1,
    title: "Deviyange Baren",
    thumbnail: "/music-playlist-thumbnail-1.jpg",
    link: "https://youtu.be/-Yj1At289rw?si=sIfD2xZDm74-wEFm",
  },
  {
    id: 2,
    title: "Love Me Like You Do",
    thumbnail: "/music-playlist-thumbnail-2.jpg",
    link: "https://youtu.be/AJtDXIazrMo?si=zVUeI-Tyu1MI4zqB",
  },
  {
    id: 3,
    title: "Marry You",
    thumbnail: "/music-playlist-thumbnail-3.jpg",
    link: "https://youtu.be/dElRVQFqj-k?si=yMrIANIcfWFF1xy7",
  },
  {
    id: 4,
    title: "Swarnapaliye",
    thumbnail: "/music-playlist-thumbnail-4.jpg",
    link: "https://youtu.be/6guWn7OYXZo?si=3SeVgtLvWpbaJKGv",
  },
  {
    id: 5,
    title: "A Thousand Years",
    thumbnail: "/music-playlist-thumbnail-5.jpg",
    link: "https://youtu.be/NZGHXy1IAHM?si=SVcN9I5w22_uhl-M",
  },
  {
    id: 6,
    title: "Mockingbird",
    thumbnail: "/music-playlist-thumbnail-6.jpg",
    link: "https://youtu.be/8jXbBZEPiWk?si=p6ajqx2bq72L2dwT",
  },
  {
    id: 7,
    title: "Sindagana",
    thumbnail: "/music-playlist-thumbnail-7.jpg",
    link: "https://youtu.be/9fGMxM92fQY?si=oc81oKCTIOONgxgu",
  },
  {
    id: 8,
    title: "Wiramayak",
    thumbnail: "/music-playlist-thumbnail-8.jpg",
    link: "https://youtu.be/w8kAjI2MogQ?si=qlv8thXY7Y_bS09L",
  },
  {
    id: 9,
    title: "Sakkarawattam",
    thumbnail: "/music-playlist-thumbnail-9.jpg",
    link: "https://youtu.be/Bh7GRCNU5oE?si=JTRPl5Pw3BFDEUDp",
  },
]

export default function MusicPage() {
  const [scrollPosition, setScrollPosition] = useState(0)
  const containerRef = useState<HTMLDivElement | null>(null)[0]

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("playlist-container")
    if (container) {
      const scrollAmount = 300
      const newPosition = direction === "left" ? scrollPosition - scrollAmount : scrollPosition + scrollAmount
      container.scrollTo({ left: newPosition, behavior: "smooth" })
      setScrollPosition(newPosition)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      <StringLights />

      <div className="relative z-10 p-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white hover:text-pink-400 transition-colors mb-8 mt-16"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="font-serif">Back to Home</span>
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Our Favorite Songs 🎵</h1>
          <p className="text-white/80 font-serif italic">The soundtrack of our friendship</p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center text-amber-900"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            id="playlist-container"
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth px-4 py-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {songs.map((song) => (
              <a
                key={song.id}
                href={song.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 group"
              >
                <div className="relative w-64 bg-gray-800/60 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105 border-2 border-amber-500/30">
                  <div className="absolute inset-0 bg-gradient-radial from-amber-400/20 via-transparent to-transparent opacity-60 pointer-events-none" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-amber-300/30 blur-3xl rounded-full pointer-events-none" />

                  <div className="relative w-full h-64 overflow-hidden bg-gradient-to-br from-gray-700 to-gray-800">
                    <img
                      src={song.thumbnail || "/placeholder.svg"}
                      alt={song.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-xl">
                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-pink-600 border-b-8 border-b-transparent ml-1" />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 text-center relative z-10">
                    <h3 className="font-serif text-lg text-white group-hover:text-amber-300 transition-colors line-clamp-2">
                      {song.title}
                    </h3>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center text-amber-900"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  )
}
