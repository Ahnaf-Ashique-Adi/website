"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"

export function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Particle system
    class Particle {
      x: number
      y: number
      z: number
      vx: number
      vy: number
      vz: number

      constructor() {
        this.x = Math.random() * canvas.width - canvas.width / 2
        this.y = Math.random() * canvas.height - canvas.height / 2
        this.z = Math.random() * 1000
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 0.5) * 0.5
        this.vz = (Math.random() - 0.5) * 2
      }

      update() {
        this.x += this.vx
        this.y += this.vy
        this.z += this.vz

        // Wrap around
        if (this.z > 1000) this.z = 0
        if (this.z < 0) this.z = 1000
        if (this.x > canvas.width / 2) this.x = -canvas.width / 2
        if (this.x < -canvas.width / 2) this.x = canvas.width / 2
        if (this.y > canvas.height / 2) this.y = -canvas.height / 2
        if (this.y < -canvas.height / 2) this.y = canvas.height / 2
      }

      draw() {
        const scale = 1000 / (1000 + this.z)
        const x2d = this.x * scale + canvas.width / 2
        const y2d = this.y * scale + canvas.height / 2
        const size = (1 - this.z / 1000) * 3

        ctx.beginPath()
        ctx.arc(x2d, y2d, size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const particles: Particle[] = []
    for (let i = 0; i < 100; i++) {
      particles.push(new Particle())
    }

    // Animation loop
    let animationId: number
    const animate = () => {
      ctx.fillStyle = theme === "dark" ? "rgba(18, 18, 18, 0.1)" : "rgba(250, 248, 245, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = theme === "dark" ? "rgba(0, 255, 100, 0.6)" : "rgba(100, 150, 120, 0.4)"

      particles.forEach((particle) => {
        particle.update()
        particle.draw()
      })

      // Draw connections
      ctx.strokeStyle = theme === "dark" ? "rgba(0, 255, 100, 0.1)" : "rgba(100, 150, 120, 0.1)"
      ctx.lineWidth = 1

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            const scale1 = 1000 / (1000 + particles[i].z)
            const scale2 = 1000 / (1000 + particles[j].z)
            const x1 = particles[i].x * scale1 + canvas.width / 2
            const y1 = particles[i].y * scale1 + canvas.height / 2
            const x2 = particles[j].x * scale2 + canvas.width / 2
            const y2 = particles[j].y * scale2 + canvas.height / 2

            ctx.beginPath()
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
            ctx.stroke()
          }
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [theme])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none opacity-40" style={{ zIndex: 0 }} />
}
