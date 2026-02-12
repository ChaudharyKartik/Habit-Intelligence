"use client"

import { useRef } from "react"

interface LineChartProps {
  data: Array<{
    label: string
    value: number
  }>
  height?: number
  className?: string
  gradient?: {
    from: string
    to: string
  }
  showArea?: boolean
}

export function LineChart({
  data,
  height = 300,
  className = "",
  gradient = { from: "#3b82f6", to: "#8b5cf6" },
  showArea = true,
}: LineChartProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  const maxValue = Math.max(...data.map((item) => item.value))
  const minValue = Math.min(...data.map((item) => item.value))
  const padding = { top: 40, right: 40, bottom: 60, left: 60 } // Increased padding
  const chartWidth = 600 - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const getY = (value: number) => {
    return padding.top + chartHeight - ((value - minValue) * chartHeight) / (maxValue - minValue)
  }

  const getX = (index: number) => {
    return padding.left + (index * chartWidth) / (data.length - 1)
  }

  const pathData = data
    .map((item, index) => {
      const x = getX(index)
      const y = getY(item.value)
      return `${index === 0 ? "M" : "L"} ${x} ${y}`
    })
    .join(" ")

  const areaPathData = showArea
    ? `${pathData} L ${getX(data.length - 1)} ${padding.top + chartHeight} L ${getX(0)} ${padding.top + chartHeight} Z`
    : ""

  return (
    <div className={`w-full flex justify-center ${className}`}>
      <svg ref={svgRef} width="100%" height={height} viewBox={`0 0 600 ${height}`} className="overflow-visible">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={gradient.from} />
            <stop offset="100%" stopColor={gradient.to} />
          </linearGradient>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={gradient.from} stopOpacity="0.3" />
            <stop offset="100%" stopColor={gradient.to} stopOpacity="0.05" />
          </linearGradient>
          <filter id="lineGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Grid lines */}
        {Array.from({ length: 5 }, (_, i) => {
          const value = minValue + (i * (maxValue - minValue)) / 4
          return (
            <g key={i}>
              <line
                x1={padding.left}
                y1={getY(value)}
                x2={padding.left + chartWidth}
                y2={getY(value)}
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="1"
                strokeDasharray="2,2"
              />
              <text
                x={padding.left - 15}
                y={getY(value) + 4}
                textAnchor="end"
                fill="rgba(255, 255, 255, 0.7)"
                fontSize="12"
                className="font-medium"
              >
                {Math.round(value)}
              </text>
            </g>
          )
        })}

        {/* X and Y axes */}
        <line
          x1={padding.left}
          y1={padding.top + chartHeight}
          x2={padding.left + chartWidth}
          y2={padding.top + chartHeight}
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="2"
        />
        <line
          x1={padding.left}
          y1={padding.top}
          x2={padding.left}
          y2={padding.top + chartHeight}
          stroke="rgba(255, 255, 255, 0.3)"
          strokeWidth="2"
        />

        {/* Area under the line */}
        {showArea && (
          <path
            d={areaPathData}
            fill="url(#areaGradient)"
            className="transition-all duration-1000"
            style={{
              animation: "areaFadeIn 1s ease-out 0.5s both",
            }}
          />
        )}

        {/* Line */}
        <path
          d={pathData}
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="3"
          filter="url(#lineGlow)"
          className="transition-all duration-1000"
          style={{
            strokeDasharray: "1000",
            strokeDashoffset: "1000",
            animation: "lineDraw 2s ease-out forwards",
          }}
        />

        {/* Data points */}
        {data.map((item, index) => (
          <g key={index}>
            <circle
              cx={getX(index)}
              cy={getY(item.value)}
              r="6"
              fill={gradient.from}
              stroke="white"
              strokeWidth="2"
              filter="url(#lineGlow)"
              className="transition-all duration-300 hover:r-8 cursor-pointer"
              style={{
                animation: `pointAppear 0.5s ease-out ${index * 0.1 + 1}s both`,
              }}
            />

            {/* X-axis labels */}
            <text
              x={getX(index)}
              y={padding.top + chartHeight + 25}
              textAnchor="middle"
              fill="rgba(255, 255, 255, 0.8)"
              fontSize="12"
              className="font-medium"
            >
              {item.label}
            </text>
          </g>
        ))}

        <style jsx>{`
          @keyframes lineDraw {
            to {
              stroke-dashoffset: 0;
            }
          }
          
          @keyframes areaFadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          
          @keyframes pointAppear {
            from {
              opacity: 0;
              transform: scale(0);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}</style>
      </svg>
    </div>
  )
}
