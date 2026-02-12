"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface DonutChartProps {
  data: Array<{
    label: string
    value: number
    color: string
  }>
  size?: number
  className?: string
  innerRadius?: number
}

export function DonutChart({ data, size = 200, className = "", innerRadius = 50 }: DonutChartProps) {
  const [animationProgress, setAnimationProgress] = useState(0)
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null)
  const [tooltip, setTooltip] = useState<{
    visible: boolean
    x: number
    y: number
    data: { label: string; value: number; color: string }
  } | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationProgress(1)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  const totalValue = data.reduce((acc, item) => acc + item.value, 0)
  const radius = (size - 20) / 2
  const center = size / 2
  let currentAngle = -90 // Start from top

  // Handle tooltip positioning relative to SVG coordinates
  const handleSegmentHover = (e: React.MouseEvent, item: (typeof data)[0], index: number) => {
    setHoveredSegment(index)
    const svg = svgRef.current
    if (svg) {
      const rect = svg.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      setTooltip({
        visible: true,
        x,
        y,
        data: item,
      })
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <svg ref={svgRef} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          {data.map((item, index) => (
            <filter key={index} id={`glow-${index}`}>
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          ))}
          <filter id="centerGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background circle with glassmorphism */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="rgba(0, 0, 0, 0.2)"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="2"
          filter="url(#centerGlow)"
        />

        {/* Segments */}
        {data.map((item, index) => {
          const startAngle = currentAngle
          const angleSize = (item.value / totalValue) * 360 * animationProgress
          const endAngle = startAngle + angleSize

          // Calculate SVG arc path
          const startX = center + radius * Math.cos((startAngle * Math.PI) / 180)
          const startY = center + radius * Math.sin((startAngle * Math.PI) / 180)
          const endX = center + radius * Math.cos((endAngle * Math.PI) / 180)
          const endY = center + radius * Math.sin((endAngle * Math.PI) / 180)

          const innerStartX = center + innerRadius * Math.cos((startAngle * Math.PI) / 180)
          const innerStartY = center + innerRadius * Math.sin((startAngle * Math.PI) / 180)
          const innerEndX = center + innerRadius * Math.cos((endAngle * Math.PI) / 180)
          const innerEndY = center + innerRadius * Math.sin((endAngle * Math.PI) / 180)

          const largeArcFlag = angleSize > 180 ? 1 : 0

          const pathData = [
            `M ${innerStartX} ${innerStartY}`,
            `L ${startX} ${startY}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
            `L ${innerEndX} ${innerEndY}`,
            `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerStartX} ${innerStartY}`,
            `Z`,
          ].join(" ")

          currentAngle = endAngle

          // Calculate center point of the segment for tooltip positioning
          const midAngle = startAngle + angleSize / 2
          const midRadius = (radius + innerRadius) / 2

          return (
            <path
              key={index}
              d={pathData}
              fill={item.color}
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="2"
              filter={`url(#glow-${index})`}
              className="transition-all duration-300 cursor-pointer"
              style={{
                transformOrigin: `${center}px ${center}px`,
                transform: hoveredSegment === index ? "scale(1.05)" : "scale(1)",
                opacity: hoveredSegment !== null && hoveredSegment !== index ? 0.6 : 1,
              }}
              onMouseEnter={(e) => handleSegmentHover(e, item, index)}
              onMouseMove={(e) => {
                if (hoveredSegment === index) {
                  handleSegmentHover(e, item, index)
                }
              }}
              onMouseLeave={() => {
                setHoveredSegment(null)
                setTooltip(null)
              }}
            />
          )
        })}

        {/* Center circle with glassmorphism */}
        <circle
          cx={center}
          cy={center}
          r={innerRadius}
          fill="rgba(0, 0, 0, 0.4)"
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="2"
          filter="url(#centerGlow)"
        />

        {/* Center text with glow */}
        <text
          x={center}
          y={center - 8}
          textAnchor="middle"
          fill="white"
          fontSize="16"
          className="font-bold"
          filter="url(#centerGlow)"
        >
          Total
        </text>
        <text
          x={center}
          y={center + 12}
          textAnchor="middle"
          fill="rgba(255, 255, 255, 0.8)"
          fontSize="14"
          className="font-medium"
        >
          {totalValue}%
        </text>
      </svg>

      {/* Animated Tooltip */}
      {tooltip && (
        <div
          className="absolute pointer-events-none glassmorphism-tooltip px-3 py-2 rounded-lg transition-all duration-200 z-50"
          style={{
            left: tooltip.x,
            top: tooltip.y - 40,
            opacity: tooltip.visible ? 1 : 0,
            transform: `translate(-50%, -50%) scale(${tooltip.visible ? 1 : 0.8})`,
          }}
        >
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tooltip.data.color }} />
            <div>
              <div className="text-white text-sm font-medium">{tooltip.data.label}</div>
              <div className="text-gray-300 text-xs">{tooltip.data.value}%</div>
            </div>
          </div>
          {/* Tooltip arrow */}
          <div
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent"
            style={{ borderTopColor: "rgba(0, 0, 0, 0.6)" }}
          />
        </div>
      )}
    </div>
  )
}
