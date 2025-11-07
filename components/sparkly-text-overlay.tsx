"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  life: number
  maxLife: number
  brightness: number
}

export function SparklyTextOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let particles: Particle[] = []
    let animationId: number

    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
      canvas.style.width = rect.width + "px"
      canvas.style.height = rect.height + "px"
    }

    setCanvasSize()
    window.addEventListener("resize", setCanvasSize)

    const createParticles = () => {
      const centerX = canvas.offsetWidth / 2
      const centerY = canvas.offsetHeight / 2.2 // Centered vertically on the TWO text
      const textWidth = canvas.offsetWidth * 0.25 // Width of TWO text
      const textHeight = canvas.offsetHeight * 0.12 // Height of TWO text

      // Create multiple particles per frame for constant sparkle
      for (let i = 0; i < 4; i++) {
        const x = centerX + (Math.random() - 0.5) * textWidth
        const y = centerY + (Math.random() - 0.5) * textHeight

        particles.push({
          x,
          y,
          size: Math.random() * 4 + 1,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          life: 0,
          maxLife: Math.random() * 80 + 50,
          brightness: Math.random() * 0.6 + 0.4,
        })
      }

      // Limit particle count
      if (particles.length > 200) {
        particles = particles.slice(-200)
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      createParticles()

      // Update and draw particles
      particles = particles.filter((particle) => {
        particle.x += particle.speedX
        particle.y += particle.speedY
        particle.life++

        const lifePercent = particle.life / particle.maxLife
        const alpha = Math.sin(lifePercent * Math.PI) * particle.brightness

        if (particle.life >= particle.maxLife) return false

        // Gold gradient colors
        const goldColors = [
          `rgba(255, 215, 0, ${alpha})`, // gold
          `rgba(255, 223, 128, ${alpha})`, // light gold
          `rgba(218, 165, 32, ${alpha})`, // goldenrod
          `rgba(255, 236, 179, ${alpha})`, // pale gold
          `rgba(255, 200, 50, ${alpha})`, // bright gold
        ]

        const color = goldColors[Math.floor(Math.random() * goldColors.length)]

        // Draw sparkle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.fill()

        // Add glow effect
        ctx.shadowBlur = 15
        ctx.shadowColor = color
        ctx.fill()
        ctx.shadowBlur = 0

        return true
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasSize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="sparkly-canvas fixed inset-0 pointer-events-none z-15"
      style={{ mixBlendMode: "screen" }}
    />
  )
}
