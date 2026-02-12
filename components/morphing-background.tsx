"use client"

import { useEffect, useRef } from "react"

export function MorphingBackground() {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const loadAnime = async () => {
      try {
        // Add a delay to ensure DOM is ready
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const anime = (await import("animejs")).default

        if (!svgRef.current) {
          console.warn("SVG ref not available")
          return
        }

        // Check if elements exist
        const circuitTraces = document.querySelectorAll(".circuit-trace")
        const dataNodes = document.querySelectorAll(".data-node")
        const hexCells = document.querySelectorAll(".hex-cell")
        
        console.log("Found elements:", {
          circuitTraces: circuitTraces.length,
          dataNodes: dataNodes.length,
          hexCells: hexCells.length
        })

        // Subtle circuit board traces - improved animation
        anime({
          targets: ".circuit-trace",
          strokeDashoffset: [0, -450], // One full cycle of the dash pattern
          duration: 6000,
          loop: true,
          delay: anime.stagger(800),
          easing: "linear",
        })

        // Gentle data nodes
        anime({
          targets: ".data-node",
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
          duration: 4000,
          loop: true,
          delay: anime.stagger(800),
          easing: "easeInOutSine",
        })

        // Slow scanning lines
        anime({
          targets: ".scan-line",
          translateY: [-100, 950],
          opacity: [0, 0.4, 0],
          duration: 8000,
          loop: true,
          delay: anime.stagger(3000),
          easing: "easeInOutQuad",
        })

        // Subtle hexagonal grid
        anime({
          targets: ".hex-cell",
          opacity: [0.1, 0.3, 0.1],
          duration: 6000,
          loop: true,
          delay: anime.stagger(500),
          easing: "easeInOutSine",
        })

        // Gentle energy flows
        anime({
          targets: ".energy-flow",
          strokeDashoffset: [0, -350], // Move the dashes along the path
          opacity: [0.4, 0.8, 0.4],
          duration: 5000,
          loop: true,
          delay: anime.stagger(1000),
          easing: "linear",
        })

        // Subtle digital particles
        anime({
          targets: ".digital-particle",
          translateX: [0, 30, -20, 0],
          translateY: [0, -25, 15, 0],
          opacity: [0.2, 0.5, 0.3, 0.2],
          scale: [0.8, 1.1, 0.9, 0.8],
          duration: 15000,
          loop: true,
          delay: anime.stagger(2000),
          easing: "easeInOutQuad",
        })

        // Gentle tech borders
        anime({
          targets: ".tech-border",
          strokeDashoffset: [0, 100],
          opacity: [0.2, 0.5, 0.2],
          duration: 6000,
          loop: true,
          direction: "alternate",
          easing: "easeInOutSine",
        })

        // Subtle holographic elements
        anime({
          targets: ".hologram",
          opacity: [0.2, 0.4, 0.2],
          duration: 5000,
          loop: true,
          delay: anime.stagger(1000),
          easing: "easeInOutQuad",
        })
        
        console.log("Anime.js animations started successfully!")
        
      } catch (error) {
        console.warn("Failed to load anime.js animations:", error)
      }
    }

    loadAnime()
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      <svg
        ref={svgRef}
        className="w-full h-full opacity-45"
        viewBox="0 0 1400 900"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Single Blue Color Gradients */}
          <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#2563eb" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.5" />
          </linearGradient>

          <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="30%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#2563eb" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="scanGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>

          {/* Blue Glow Filter */}
          <filter id="blueGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#3b82f6" floodOpacity="0.6" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Blue Hexagonal Tech Grid */}
        <g opacity="0.35">
          {Array.from({ length: 6 }, (_, row) =>
            Array.from({ length: 10 }, (_, col) => {
              const x = col * 140 + (row % 2) * 70
              const y = row * 120 + 60
              return (
                <polygon
                  key={`hex-${row}-${col}`}
                  className="hex-cell"
                  points={`${x},${y - 15} ${x + 13},${y - 8} ${x + 13},${y + 8} ${x},${y + 15} ${x - 13},${y + 8} ${x - 13},${y - 8}`}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="0.5"
                  filter="url(#blueGlow)"
                />
              )
            }),
          )}
        </g>

        {/* Blue Circuit Board Traces */}
        <g>
          <path
            className="circuit-trace"
            d="M0,200 L300,200 L350,250 L650,250 L700,200 L1000,200 L1400,200"
            stroke="url(#blueGrad)"
            strokeWidth="1.5"
            fill="none"
            strokeDasharray="30,15"
            strokeDashoffset="0"
            filter="url(#blueGlow)"
          />
          <path
            className="circuit-trace"
            d="M0,400 L250,400 L300,350 L600,350 L650,400 L950,400 L1400,400"
            stroke="url(#blueGrad)"
            strokeWidth="1.2"
            fill="none"
            strokeDasharray="30,15"
            strokeDashoffset="0"
            filter="url(#blueGlow)"
          />
          <path
            className="circuit-trace"
            d="M0,600 L200,600 L250,550 L550,550 L600,600 L900,600 L1400,600"
            stroke="url(#blueGrad)"
            strokeWidth="1.3"
            fill="none"
            strokeDasharray="30,15"
            strokeDashoffset="0"
            filter="url(#blueGlow)"
          />
        </g>

        {/* Blue Data Nodes */}
        <g>
          <circle className="data-node" cx="350" cy="250" r="4" fill="url(#nodeGrad)" filter="url(#blueGlow)" />
          <circle className="data-node" cx="700" cy="200" r="3.5" fill="url(#nodeGrad)" filter="url(#blueGlow)" />
          <circle className="data-node" cx="300" cy="350" r="4.5" fill="url(#nodeGrad)" filter="url(#blueGlow)" />
          <circle className="data-node" cx="650" cy="400" r="3" fill="url(#nodeGrad)" filter="url(#blueGlow)" />
          <circle className="data-node" cx="250" cy="550" r="4" fill="url(#nodeGrad)" filter="url(#blueGlow)" />
          <circle className="data-node" cx="600" cy="600" r="3.5" fill="url(#nodeGrad)" filter="url(#blueGlow)" />
        </g>

        {/* Blue Energy Flow Lines */}
        <g>
          <path
            className="energy-flow"
            d="M100,150 Q400,250 700,150 T1300,150"
            stroke="#3b82f6"
            strokeWidth="1"
            fill="none"
            strokeDasharray="25,10"
            strokeDashoffset="0"
            filter="url(#blueGlow)"
          />
          <path
            className="energy-flow"
            d="M200,500 Q500,600 800,500 T1200,500"
            stroke="#2563eb"
            strokeWidth="0.8"
            fill="none"
            strokeDasharray="25,10"
            strokeDashoffset="0"
            filter="url(#blueGlow)"
          />
          <path
            className="energy-flow"
            d="M150,750 Q450,650 750,750 T1250,750"
            stroke="#1d4ed8"
            strokeWidth="1.1"
            fill="none"
            strokeDasharray="25,10"
            strokeDashoffset="0"
            filter="url(#blueGlow)"
          />
        </g>

        {/* Blue Scanning Lines */}
        <g>
          <rect className="scan-line" x="0" y="0" width="1400" height="2" fill="url(#scanGrad)" />
          <rect className="scan-line" x="0" y="0" width="1400" height="1.5" fill="url(#scanGrad)" opacity="0.7" />
        </g>

        {/* Blue Digital Particles */}
        <g>
          <rect
            className="digital-particle"
            x="250"
            y="180"
            width="2"
            height="2"
            fill="#3b82f6"
            filter="url(#blueGlow)"
          />
          <rect
            className="digital-particle"
            x="550"
            y="320"
            width="1.5"
            height="1.5"
            fill="#2563eb"
            filter="url(#blueGlow)"
          />
          <rect
            className="digital-particle"
            x="850"
            y="280"
            width="2.5"
            height="2.5"
            fill="#1d4ed8"
            filter="url(#blueGlow)"
          />
          <rect
            className="digital-particle"
            x="450"
            y="520"
            width="2"
            height="2"
            fill="#3b82f6"
            filter="url(#blueGlow)"
          />
          <rect
            className="digital-particle"
            x="750"
            y="680"
            width="1.8"
            height="1.8"
            fill="#2563eb"
            filter="url(#blueGlow)"
          />
        </g>

        {/* Blue Tech Borders */}
        <g>
          <rect
            className="tech-border"
            x="80"
            y="80"
            width="180"
            height="120"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="0.8"
            strokeDasharray="5,5"
            filter="url(#blueGlow)"
          />
          <rect
            className="tech-border"
            x="1140"
            y="300"
            width="200"
            height="150"
            fill="none"
            stroke="#2563eb"
            strokeWidth="0.6"
            strokeDasharray="4,6"
            filter="url(#blueGlow)"
          />
          <rect
            className="tech-border"
            x="120"
            y="700"
            width="160"
            height="140"
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="0.9"
            strokeDasharray="6,4"
            filter="url(#blueGlow)"
          />
        </g>

        {/* Blue Holographic Elements */}
        <g>
          <polygon
            className="hologram"
            points="700,80 730,100 700,120 670,100"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="0.8"
            filter="url(#blueGlow)"
          />
          <polygon
            className="hologram"
            points="1200,500 1230,520 1200,540 1170,520"
            fill="none"
            stroke="#2563eb"
            strokeWidth="0.6"
            filter="url(#blueGlow)"
          />
          <polygon
            className="hologram"
            points="300,820 330,840 300,860 270,840"
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="0.9"
            filter="url(#blueGlow)"
          />
        </g>
      </svg>
    </div>
  )
}
