"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

export default function JourneyPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollY, setScrollY] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const handleScroll = () => {
      if (containerRef.current) {
        setScrollY(window.scrollY)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [mounted])

  const chapters = [
    {
      year: "2017",
      title: "Grade 9 - How We Met",
      description:
        "So this is where it all started. Two girls in school uniforms just vibing in Grade 9. We went to all the classes together, studied for OL together (well, tried to), and honestly? We barely learned anything because we were too busy laughing at random stuff.",
      image: "/friend-photo-1.jpg",
    },
    {
      year: "2019-2020",
      title: "Esoft Days",
      description:
        "Esoft era was literally the best. We thought we'd actually study IT stuff but nah, mostly just goofing around and making inside jokes. Somehow we passed though. Those days were pure chaos and we loved every second of it.",
      image: "/friend-photo-2.jpg",
    },
    {
      year: "2020-2022",
      title: "The Worst Thing Ever",
      description:
        "Then came AL. She had to go one way, I had to go another way. Different schools. Different everything. This was honestly the worst part. Like we couldn't even see each other and it sucked so bad. We couldn't talk much but we were literally thinking about each other the WHOLE time.",
      image: "/handwritten-note.jpg",
    },
    {
      year: "2022 - Now",
      title: "Back Together Forever",
      description:
        "AND WE'RE BACK BABY! Took forever but here we are. We're never leaving each other again. Best friends forever and we mean it this time. Nothing's gonna separate us now.",
      image: "/friend-photo-4.jpg",
    },
  ]

  const getChapterVisibility = (index: number) => {
    if (!mounted || typeof window === "undefined") {
      return { opacity: 0.3, scale: 0.9, brightness: 0.3 }
    }

    const viewportHeight = window.innerHeight
    const chapterElements = containerRef.current?.querySelectorAll(".chapter-item")
    if (!chapterElements || !chapterElements[index]) return { opacity: 0.3, scale: 0.9, brightness: 0.3 }

    const rect = chapterElements[index].getBoundingClientRect()
    const centerY = rect.top + rect.height / 2
    const viewportCenter = viewportHeight / 2

    const distance = Math.abs(centerY - viewportCenter)
    const maxDistance = viewportHeight / 2

    const visibility = Math.max(0, 1 - distance / maxDistance)
    const opacity = 0.3 + visibility * 0.7
    const scale = 0.9 + visibility * 0.1
    const brightness = 0.3 + visibility * 0.7

    return { opacity, scale, brightness }
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative" ref={containerRef}>
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="spotlight spotlight-1" />
        <div className="spotlight spotlight-2" />
        <div className="spotlight spotlight-3" />
        <div className="spotlight spotlight-4" />
        <div className="spotlight spotlight-5" />
        <div className="spotlight spotlight-6" />
      </div>

      <Link
        href="/"
        className="fixed top-6 left-6 z-50 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/20 transition-all text-white"
      >
        ← Back
      </Link>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <h1 className="text-6xl md:text-8xl font-black text-center mb-4 text-white">Our Journey</h1>
        <p className="text-center text-pink-200 text-xl mb-16">Two best friends, one wild story</p>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-400 via-purple-400 to-rose-400 opacity-30" />

          {/* Chapters */}
          {chapters.map((chapter, index) => {
            const visibility = getChapterVisibility(index)

            return (
              <div
                key={index}
                className="chapter-item relative mb-32 transition-all duration-500"
                style={{
                  opacity: visibility.opacity,
                  transform: `scale(${visibility.scale})`,
                }}
              >
                <div className={`flex items-center gap-8 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div
                    className="flex-1"
                    style={{
                      textAlign: index % 2 === 0 ? "right" : "left",
                      paddingRight: index % 2 === 0 ? "2rem" : 0,
                      paddingLeft: index % 2 === 1 ? "2rem" : 0,
                    }}
                  >
                    <div
                      className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border-2 border-pink-300/20 transition-all duration-500"
                      style={{
                        borderColor: `rgba(244, 114, 182, ${0.2 + visibility.brightness * 0.4})`,
                      }}
                    >
                      <div className="text-pink-300 font-bold text-sm mb-2">{chapter.year}</div>
                      <h2 className="text-3xl font-bold mb-4 text-white">{chapter.title}</h2>
                      <p className="text-pink-200/90 leading-relaxed">{chapter.description}</p>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 border-4 border-black shadow-lg transition-all duration-500"
                      style={{
                        transform: `scale(${1 + visibility.brightness * 0.5})`,
                        boxShadow: `0 0 ${20 * visibility.brightness}px rgba(244, 114, 182, ${visibility.brightness})`,
                      }}
                    />
                  </div>

                  <div
                    className="flex-1"
                    style={{
                      paddingLeft: index % 2 === 0 ? "2rem" : 0,
                      paddingRight: index % 2 === 1 ? "2rem" : 0,
                    }}
                  >
                    <div
                      className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-pink-300/20 transition-all duration-500"
                      style={{
                        borderColor: `rgba(244, 114, 182, ${0.2 + visibility.brightness * 0.4})`,
                        filter: `brightness(${visibility.brightness})`,
                      }}
                    >
                      <img
                        src={chapter.image || "/placeholder.svg"}
                        alt={chapter.title}
                        className="w-full h-80 object-cover grayscale"
                      />
                      {/* Spotlight overlay */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background: `radial-gradient(circle at center, transparent 0%, rgba(0,0,0,${1 - visibility.brightness}) 100%)`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-20">
          <div className="inline-block bg-white/10 backdrop-blur-sm px-8 py-4 rounded-full border-2 border-pink-300/30">
            <p className="text-2xl font-semibold text-pink-200">From classroom chaos to forever friendship 💕</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .spotlight {
          position: fixed;
          width: 150px;
          height: 500px;
          background: radial-gradient(
            ellipse at center top,
            rgba(255, 252, 220, 0.5) 0%,
            rgba(255, 248, 180, 0.3) 15%,
            rgba(255, 244, 140, 0.15) 30%,
            rgba(255, 240, 100, 0.05) 50%,
            transparent 80%
          );
          filter: blur(25px);
          animation: spotlight-flicker 4s ease-in-out infinite;
          pointer-events: none;
        }

        .spotlight-1 {
          left: 5%;
          animation-delay: 0s;
        }

        .spotlight-2 {
          left: 22%;
          animation-delay: 0.7s;
        }

        .spotlight-3 {
          left: 40%;
          animation-delay: 1.4s;
        }

        .spotlight-4 {
          left: 58%;
          animation-delay: 2.1s;
        }

        .spotlight-5 {
          left: 76%;
          animation-delay: 2.8s;
        }

        .spotlight-6 {
          left: 92%;
          animation-delay: 3.5s;
        }

        @keyframes spotlight-flicker {
          0%,
          100% {
            opacity: 0.7;
            transform: scaleY(1);
          }
          25% {
            opacity: 0.85;
            transform: scaleY(1.05);
          }
          50% {
            opacity: 1;
            transform: scaleY(1.1);
          }
          75% {
            opacity: 0.8;
            transform: scaleY(1.02);
          }
        }
      `}</style>
    </div>
  )
}
