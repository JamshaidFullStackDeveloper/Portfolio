"use client"

import { useEffect, useRef } from "react"

export function BackgroundAnimation() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }

        resizeCanvas()
        window.addEventListener("resize", resizeCanvas)

        // Enhanced particle system with multiple types
        const particles: Array<{
            x: number
            y: number
            vx: number
            vy: number
            size: number
            opacity: number
            type: 'star' | 'orb' | 'spark'
            pulse: number
            trail: Array<{ x: number, y: number, opacity: number }>
        }> = []

        // Floating geometric shapes
        const shapes: Array<{
            x: number
            y: number
            vx: number
            vy: number
            rotation: number
            rotationSpeed: number
            size: number
            opacity: number
            type: 'triangle' | 'hexagon' | 'diamond'
        }> = []

        // Create diverse particles
        for (let i = 0; i < 80; i++) {
            const types: ('star' | 'orb' | 'spark')[] = ['star', 'orb', 'spark']
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                size: Math.random() * 4 + 1,
                opacity: Math.random() * 0.8 + 0.2,
                type: types[Math.floor(Math.random() * types.length)],
                pulse: Math.random() * Math.PI * 2,
                trail: []
            })
        }

        // Create floating shapes
        for (let i = 0; i < 12; i++) {
            const types: ('triangle' | 'hexagon' | 'diamond')[] = ['triangle', 'hexagon', 'diamond']
            shapes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                rotation: 0,
                rotationSpeed: (Math.random() - 0.5) * 0.02,
                size: Math.random() * 30 + 15,
                opacity: Math.random() * 0.15 + 0.05,
                type: types[Math.floor(Math.random() * types.length)]
            })
        }

        const bgImage = new Image()
        bgImage.src = "/images/Cover.jpg"

        let time = 0

        // Helper function to draw star
        const drawStar = (x: number, y: number, size: number, opacity: number) => {
            const spikes = 5
            const outerRadius = size
            const innerRadius = size * 0.4

            ctx.save()
            ctx.translate(x, y)
            ctx.beginPath()

            for (let i = 0; i < spikes * 2; i++) {
                const angle = (i * Math.PI) / spikes
                const radius = i % 2 === 0 ? outerRadius : innerRadius
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius
                if (i === 0) ctx.moveTo(x, y)
                else ctx.lineTo(x, y)
            }

            ctx.closePath()
            ctx.fillStyle = `rgba(147, 197, 253, ${opacity})`
            ctx.fill()
            ctx.restore()
        }

        // Helper function to draw hexagon
        const drawHexagon = (x: number, y: number, size: number, rotation: number, opacity: number) => {
            ctx.save()
            ctx.translate(x, y)
            ctx.rotate(rotation)
            ctx.beginPath()

            for (let i = 0; i < 6; i++) {
                const angle = (i * Math.PI) / 3
                const x = Math.cos(angle) * size
                const y = Math.sin(angle) * size
                if (i === 0) ctx.moveTo(x, y)
                else ctx.lineTo(x, y)
            }

            ctx.closePath()
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`
            ctx.lineWidth = 2
            ctx.stroke()
            ctx.restore()
        }

        // Helper function to draw triangle
        const drawTriangle = (x: number, y: number, size: number, rotation: number, opacity: number) => {
            ctx.save()
            ctx.translate(x, y)
            ctx.rotate(rotation)
            ctx.beginPath()

            for (let i = 0; i < 3; i++) {
                const angle = (i * Math.PI * 2) / 3 - Math.PI / 2
                const x = Math.cos(angle) * size
                const y = Math.sin(angle) * size
                if (i === 0) ctx.moveTo(x, y)
                else ctx.lineTo(x, y)
            }

            ctx.closePath()
            ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`
            ctx.lineWidth = 2
            ctx.stroke()
            ctx.restore()
        }

        // Helper function to draw diamond
        const drawDiamond = (x: number, y: number, size: number, rotation: number, opacity: number) => {
            ctx.save()
            ctx.translate(x, y)
            ctx.rotate(rotation)
            ctx.beginPath()
            ctx.moveTo(0, -size)
            ctx.lineTo(size, 0)
            ctx.lineTo(0, size)
            ctx.lineTo(-size, 0)
            ctx.closePath()
            ctx.strokeStyle = `rgba(34, 197, 94, ${opacity})`
            ctx.lineWidth = 2
            ctx.stroke()
            ctx.restore()
        }

        const animate = () => {
            time += 0.01

            // Create animated gradient background
            const gradient = ctx.createRadialGradient(
                canvas.width / 2, canvas.height / 2, 0,
                canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 2
            )
            gradient.addColorStop(0, `rgba(15, 23, 42, ${0.95 + Math.sin(time) * 0.05})`)
            gradient.addColorStop(0.5, `rgba(30, 41, 59, ${0.9 + Math.sin(time * 1.2) * 0.1})`)
            gradient.addColorStop(1, `rgba(2, 6, 23, ${0.98})`)

            // Draw background with optional image
            if (bgImage.complete) {
                ctx.filter = "blur(3px) brightness(0.3)"
                ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height)
                ctx.filter = "none"

                // Overlay gradient
                ctx.fillStyle = gradient
                ctx.fillRect(0, 0, canvas.width, canvas.height)
            } else {
                ctx.fillStyle = gradient
                ctx.fillRect(0, 0, canvas.width, canvas.height)
            }

            // Animate floating shapes
            shapes.forEach(shape => {
                shape.x += shape.vx
                shape.y += shape.vy
                shape.rotation += shape.rotationSpeed

                // Wrap around screen
                if (shape.x < -50) shape.x = canvas.width + 50
                if (shape.x > canvas.width + 50) shape.x = -50
                if (shape.y < -50) shape.y = canvas.height + 50
                if (shape.y > canvas.height + 50) shape.y = -50

                // Draw shapes with pulsing opacity
                const pulsingOpacity = shape.opacity * (1 + Math.sin(time * 2 + shape.x * 0.01) * 0.3)

                switch (shape.type) {
                    case 'hexagon':
                        drawHexagon(shape.x, shape.y, shape.size, shape.rotation, pulsingOpacity)
                        break
                    case 'triangle':
                        drawTriangle(shape.x, shape.y, shape.size, shape.rotation, pulsingOpacity)
                        break
                    case 'diamond':
                        drawDiamond(shape.x, shape.y, shape.size, shape.rotation, pulsingOpacity)
                        break
                }
            })

            // Animate particles
            particles.forEach((particle, index) => {
                // Update position
                particle.x += particle.vx
                particle.y += particle.vy
                particle.pulse += 0.05

                // Boundary bouncing
                if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
                if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

                // Update trail
                particle.trail.unshift({ x: particle.x, y: particle.y, opacity: particle.opacity })
                if (particle.trail.length > 8) particle.trail.pop()

                // Draw trail for orbs and sparks
                if (particle.type === 'orb' || particle.type === 'spark') {
                    particle.trail.forEach((point, i) => {
                        const trailOpacity = point.opacity * (1 - i / particle.trail.length) * 0.5
                        ctx.beginPath()
                        ctx.arc(point.x, point.y, particle.size * (1 - i / particle.trail.length), 0, Math.PI * 2)
                        ctx.fillStyle = particle.type === 'orb'
                            ? `rgba(59, 130, 246, ${trailOpacity})`
                            : `rgba(251, 191, 36, ${trailOpacity})`
                        ctx.fill()
                    })
                }

                // Draw main particle with pulsing effect
                const pulseEffect = 1 + Math.sin(particle.pulse) * 0.3
                const currentSize = particle.size * pulseEffect

                switch (particle.type) {
                    case 'star':
                        drawStar(particle.x, particle.y, currentSize, particle.opacity * pulseEffect)
                        break
                    case 'orb':
                        // Outer glow
                        ctx.beginPath()
                        ctx.arc(particle.x, particle.y, currentSize * 2, 0, Math.PI * 2)
                        const glowGradient = ctx.createRadialGradient(
                            particle.x, particle.y, 0,
                            particle.x, particle.y, currentSize * 2
                        )
                        glowGradient.addColorStop(0, `rgba(59, 130, 246, ${particle.opacity * 0.3})`)
                        glowGradient.addColorStop(1, 'rgba(59, 130, 246, 0)')
                        ctx.fillStyle = glowGradient
                        ctx.fill()

                        // Main orb
                        ctx.beginPath()
                        ctx.arc(particle.x, particle.y, currentSize, 0, Math.PI * 2)
                        ctx.fillStyle = `rgba(59, 130, 246, ${particle.opacity})`
                        ctx.fill()
                        break
                    case 'spark':
                        ctx.beginPath()
                        ctx.arc(particle.x, particle.y, currentSize, 0, Math.PI * 2)
                        ctx.fillStyle = `rgba(251, 191, 36, ${particle.opacity * pulseEffect})`
                        ctx.fill()

                        // Spark rays
                        for (let i = 0; i < 4; i++) {
                            const angle = (i * Math.PI) / 2 + particle.pulse
                            ctx.beginPath()
                            ctx.moveTo(particle.x, particle.y)
                            ctx.lineTo(
                                particle.x + Math.cos(angle) * currentSize * 3,
                                particle.y + Math.sin(angle) * currentSize * 3
                            )
                            ctx.strokeStyle = `rgba(251, 191, 36, ${particle.opacity * 0.5})`
                            ctx.lineWidth = 1
                            ctx.stroke()
                        }
                        break
                }

                // Enhanced connection lines with multiple colors
                particles.slice(index + 1).forEach((otherParticle) => {
                    const dx = particle.x - otherParticle.x
                    const dy = particle.y - otherParticle.y
                    const distance = Math.sqrt(dx * dx + dy * dy)

                    if (distance < 120) {
                        ctx.beginPath()
                        ctx.moveTo(particle.x, particle.y)
                        ctx.lineTo(otherParticle.x, otherParticle.y)

                        // Color based on particle types
                        let connectionColor = '59, 130, 246' // default blue
                        if ((particle.type === 'star' || otherParticle.type === 'star')) {
                            connectionColor = '147, 197, 253' // light blue
                        } else if ((particle.type === 'spark' || otherParticle.type === 'spark')) {
                            connectionColor = '251, 191, 36' // amber
                        }

                        const alpha = 0.15 * (1 - distance / 120) * (1 + Math.sin(time * 2) * 0.2)
                        ctx.strokeStyle = `rgba(${connectionColor}, ${alpha})`
                        ctx.lineWidth = 1
                        ctx.stroke()
                    }
                })
            })

            requestAnimationFrame(animate)
        }

        animate()

        return () => {
            window.removeEventListener("resize", resizeCanvas)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0"
        />
    )
}