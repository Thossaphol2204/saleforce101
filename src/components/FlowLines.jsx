import { useEffect, useState } from 'react'

export default function FlowLines() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 600)
    return () => clearTimeout(t)
  }, [])

  if (!mounted) return null

  // Use horizontal bezier curves for a smooth flow
  const createPathLeft = (y) => `M 280,${y} C 400,${y} 380,200 500,200`
  const createPathRight = (y) => `M 700,200 C 820,200 800,${y} 920,${y}`

  const yPositions = [140, 170, 200, 230, 260]

  return (
    <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
      <svg
        className="w-full h-full"
        viewBox="0 0 1200 400"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="flowGradLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00A1E0" stopOpacity="0.05" />
            <stop offset="70%" stopColor="#00A1E0" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00A1E0" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="flowGradRight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00A1E0" stopOpacity="0.1" />
            <stop offset="30%" stopColor="#1ECBE1" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1ECBE1" stopOpacity="0.05" />
          </linearGradient>
          <filter id="glowLine">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient background lines */}
        {yPositions.map((y, i) => (
          <g key={`bg-left-${i}`}>
            <path
              d={createPathLeft(y)}
              stroke="#00A1E0" strokeWidth="1" strokeOpacity="0.15"
            />
          </g>
        ))}
        {yPositions.map((y, i) => (
          <g key={`bg-right-${i}`}>
            <path
              d={createPathRight(y)}
              stroke="#1ECBE1" strokeWidth="1" strokeOpacity="0.15"
            />
          </g>
        ))}

        {/* Thick glowing animated paths */}
        {[160, 200, 240].map((y, i) => {
          const pathLeft = createPathLeft(y)
          const pathRight = createPathRight(y)
          return (
            <g key={`lines-${i}`}>
              {/* Left flowing gradient */}
              <path
                d={pathLeft}
                stroke="url(#flowGradLeft)" strokeWidth="4" strokeLinecap="round"
                className="flow-line-right" style={{ animationDelay: `${i * 0.3}s` }} filter="url(#glowLine)"
              />
              {/* Left dashed data packet */}
              <path
                d={pathLeft}
                stroke="#ffffff" strokeWidth="2" strokeDasharray="4 12" strokeOpacity="0.7" strokeLinecap="round"
                className="flow-line-right" style={{ animationDelay: `${i * 0.3}s` }} filter="url(#glowLine)"
              />
              
              {/* Right flowing gradient */}
              <path
                d={pathRight}
                stroke="url(#flowGradRight)" strokeWidth="4" strokeLinecap="round"
                className="flow-line-right" style={{ animationDelay: `${i * 0.3 + 0.15}s` }} filter="url(#glowLine)"
              />
              {/* Right dashed data packet */}
              <path
                d={pathRight}
                stroke="#ffffff" strokeWidth="2" strokeDasharray="4 12" strokeOpacity="0.7" strokeLinecap="round"
                className="flow-line-right" style={{ animationDelay: `${i * 0.3 + 0.15}s` }} filter="url(#glowLine)"
              />
            </g>
          )
        })}

        {/* Traveling bright particles (Data Nodes) */}
        {yPositions.map((y, i) => (
          <g key={`particles-${i}`}>
            <circle r="3.5" fill="#ffffff" filter="url(#glowLine)">
              <animateMotion dur={`${2.5 + (i%3) * 0.4}s`} repeatCount="indefinite" path={createPathLeft(y)} />
              <animate attributeName="opacity" values="0;1;1;0" dur={`${2.5 + (i%3) * 0.4}s`} repeatCount="indefinite" />
            </circle>
            <circle r="3.5" fill="#ffffff" filter="url(#glowLine)">
              <animateMotion dur={`${2.5 + (i%3) * 0.4}s`} repeatCount="indefinite" path={createPathRight(y)} />
              <animate attributeName="opacity" values="0;1;1;0" dur={`${2.5 + (i%3) * 0.4}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>
    </div>
  )
}
