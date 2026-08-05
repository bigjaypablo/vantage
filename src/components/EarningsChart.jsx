import { useEffect, useRef, useState } from 'react'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function EarningsChart({ data }) {
  const pathRef = useRef(null)
  const [drawn, setDrawn] = useState(false)

  const width = 100
  const height = 40
  const max = Math.max(...data) * 1.15
  const min = 0

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((val - min) / (max - min)) * height
    return [x, y]
  })

  const linePath = points
    .map(([x, y], i) => (i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`))
    .join(' ')

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`

  useEffect(() => {
    const raf = requestAnimationFrame(() => setDrawn(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  const pathLength = 200

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="w-full h-28 sm:h-36"
      >
        <defs>
          <linearGradient id="earningsFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00E8B4" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#00E8B4" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d={areaPath}
          fill="url(#earningsFill)"
          className="transition-opacity duration-700"
          style={{ opacity: drawn ? 1 : 0 }}
        />

        <path
          ref={pathRef}
          d={linePath}
          fill="none"
          stroke="#00E8B4"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          style={{
            strokeDasharray: pathLength,
            strokeDashoffset: drawn ? 0 : pathLength,
            transition: 'stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {points.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === points.length - 1 ? 1.8 : 1.1}
            fill={i === points.length - 1 ? '#00E8B4' : '#F5F5F7'}
            fillOpacity={i === points.length - 1 ? 1 : 0.35}
            style={{
              opacity: drawn ? 1 : 0,
              transition: `opacity 0.3s ease ${0.9 + i * 0.05}s`,
            }}
          />
        ))}
      </svg>

      <div className="flex justify-between mt-2 px-0.5">
        {DAYS.map((d) => (
          <span key={d} className="text-[10px] text-muted">{d}</span>
        ))}
      </div>
    </div>
  )
}

export default EarningsChart
