"use client"

import { useEffect, useRef } from "react"

export function ProfileAvatar({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const animate = () => {
      if (!svgRef.current) return

      // Animate the hair wave
      const hair = svgRef.current.querySelector("#hair")
      if (hair) {
        const t = Date.now() / 1000
        const translateY = Math.sin(t * 2) * 2
        hair.setAttribute("transform", `translate(0, ${translateY})`)
      }

      // Animate the eyes blinking
      const leftEye = svgRef.current.querySelector("#left-eye")
      const rightEye = svgRef.current.querySelector("#right-eye")

      if (leftEye && rightEye) {
        // Blink every 3-5 seconds
        const shouldBlink = Math.floor(Date.now() / 1000) % Math.floor(Math.random() * 3 + 3) === 0

        if (shouldBlink) {
          leftEye.setAttribute("ry", "0.5")
          rightEye.setAttribute("ry", "0.5")

          // Open eyes after 150ms
          setTimeout(() => {
            if (leftEye && rightEye) {
              leftEye.setAttribute("ry", "3")
              rightEye.setAttribute("ry", "3")
            }
          }, 150)
        }
      }

      requestAnimationFrame(animate)
    }

    const animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [])

  return (
    <svg ref={svgRef} viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx="50" cy="50" r="50" fill="#3B82F6" />

      {/* Face */}
      <circle cx="50" cy="50" r="40" fill="#F9FAFB" />

      {/* Hair */}
      <g id="hair">
        <path
          d="M20 30C20 30 30 10 50 10C70 10 80 30 80 30V40C80 40 70 30 50 30C30 30 20 40 20 40V30Z"
          fill="#1F2937"
        />
      </g>

      {/* Eyes */}
      <ellipse id="left-eye" cx="35" cy="45" rx="5" ry="3" fill="#1F2937" />
      <ellipse id="right-eye" cx="65" cy="45" rx="5" ry="3" fill="#1F2937" />

      {/* Smile */}
      <path
        d="M35 65C35 65 40 75 50 75C60 75 65 65 65 65"
        stroke="#1F2937"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Glasses */}
      <rect x="25" y="40" width="20" height="10" rx="5" fill="none" stroke="#6B7280" strokeWidth="2" />
      <rect x="55" y="40" width="20" height="10" rx="5" fill="none" stroke="#6B7280" strokeWidth="2" />
      <line x1="45" y1="45" x2="55" y2="45" stroke="#6B7280" strokeWidth="2" />
    </svg>
  )
}

export function AnimatedProfileAvatar({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const animate = () => {
      if (!svgRef.current) return

      // Animate the blob
      const blob = svgRef.current.querySelector("#blob")
      if (blob) {
        const t = Date.now() / 1000
        const scale = 1 + Math.sin(t) * 0.05
        const rotate = Math.sin(t * 0.5) * 10
        blob.setAttribute("transform", `rotate(${rotate}, 50, 50) scale(${scale})`)
      }

      // Animate the features
      const features = svgRef.current.querySelector("#features")
      if (features) {
        const t = Date.now() / 1000
        const translateY = Math.sin(t * 1.5) * 2
        features.setAttribute("transform", `translate(0, ${translateY})`)
      }

      requestAnimationFrame(animate)
    }

    const animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [])

  return (
    <svg ref={svgRef} viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Animated blob background */}
      <path
        id="blob"
        d="M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10 Z"
        fill="#A855F7"
      />

      {/* Features */}
      <g id="features">
        {/* Eyes */}
        <circle cx="35" cy="40" r="5" fill="white" />
        <circle cx="65" cy="40" r="5" fill="white" />
        <circle cx="35" cy="40" r="2" fill="black" />
        <circle cx="65" cy="40" r="2" fill="black" />

        {/* Smile */}
        <path d="M30,60 Q50,75 70,60" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}
