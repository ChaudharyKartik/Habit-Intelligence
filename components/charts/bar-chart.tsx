"use client"

import { useRef, useEffect, useState } from "react"

interface BarChartProps {
  data: Array<{
    label: string
    value: number
    total?: number
  }>
  height?: number
  className?: string
  gradient?: {
    from: string
    to: string
  }
}

export function BarChart({
  data,
  height = 300,
  className = "",
  gradient = { from: "#3b82f6", to: "#8b5cf6" },
}: BarChartProps) {
  const [animationProgress, setAnimationProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationProgress(1)
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  const maxValue = Math.max(...data.map((item) => item.total || item.value))
  const barWidth = 60
  const barSpacing = 20
  const totalWidth = data.length * (barWidth + barSpacing) - barSpacing
  const chartHeight = height - 120 // Increased bottom margin
  const topPadding = 40 // Added top padding

  return (
    <div className={`w-full flex justify-center ${className}`}>
      <div className="relative overflow-x-auto">
        <div
          className="relative mx-auto"
          style={{ width: `${Math.max(totalWidth + 80, 400)}px`, height: `${height}px` }}
          ref={containerRef}
        >
          {/* Grid background */}
          <div className="absolute inset-0">
            {[0, 25, 50, 75, 100].map((percentage) => (
              <div
                key={percentage}
                className="absolute w-full border-t border-white/10"
                style={{
                  top: `${topPadding + (chartHeight * (100 - percentage)) / 100}px`,
                }}
              >
                <span className="absolute -left-12 -top-2 text-xs text-white/60 font-medium">
                  {Math.round((maxValue * percentage) / 100)}
                </span>
              </div>
            ))}
          </div>

          {/* Bars */}
          {data.map((item, index) => {
            const barHeight = (item.value / maxValue) * chartHeight * animationProgress
            const totalBarHeight = item.total ? (item.total / maxValue) * chartHeight : barHeight
            const x = 40 + index * (barWidth + barSpacing) // Increased left margin
            const y = topPadding + chartHeight - totalBarHeight

            return (
              <div key={index} className="absolute">
                {/* Background bar (total) */}
                {item.total && (
                  <div
                    className="absolute glassmorphism-badge rounded-lg transition-all duration-1000"
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                      width: `${barWidth}px`,
                      height: `${totalBarHeight}px`,
                      background: "rgba(107, 114, 128, 0.3)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      animationDelay: `${index * 0.1}s`,
                    }}
                  />
                )}

                {/* Main bar */}
                <div
                  className="absolute rounded-lg transition-all duration-1000 hover:scale-105 cursor-pointer"
                  style={{
                    left: `${x}px`,
                    top: `${topPadding + chartHeight - barHeight}px`,
                    width: `${barWidth}px`,
                    height: `${barHeight}px`,
                    background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    boxShadow: `0 8px 32px 0 rgba(59, 130, 246, 0.3)`,
                    animationDelay: `${index * 0.1 + 0.2}s`,
                  }}
                >
                  {/* Shine effect */}
                  <div
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, transparent 50%, rgba(255, 255, 255, 0.1) 100%)",
                    }}
                  />
                </div>

                {/* Value label */}
                <div
                  className="absolute glassmorphism-tooltip px-2 py-1 rounded-md transition-all duration-500"
                  style={{
                    left: `${x + barWidth / 2 - 15}px`,
                    top: `${topPadding + chartHeight - barHeight - 40}px`,
                    background: "rgba(0, 0, 0, 0.6)",
                    backdropFilter: "blur(18px)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    opacity: animationProgress,
                    transform: `translateY(${(1 - animationProgress) * 10}px)`,
                    animationDelay: `${index * 0.1 + 0.5}s`,
                  }}
                >
                  <span className="text-white text-xs font-medium">{item.value}</span>
                  {item.total && <span className="text-gray-400 text-xs">/{item.total}</span>}
                </div>

                {/* X-axis label */}
                <div
                  className="absolute text-center transition-all duration-500"
                  style={{
                    left: `${x}px`,
                    top: `${height - 60}px`,
                    width: `${barWidth}px`,
                    opacity: animationProgress,
                    transform: `translateY(${(1 - animationProgress) * 10}px)`,
                    animationDelay: `${index * 0.1 + 0.3}s`,
                  }}
                >
                  <span className="text-white/80 text-sm font-medium">{item.label}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
