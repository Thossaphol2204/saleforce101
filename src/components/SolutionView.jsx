import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Cloud, Eye } from 'lucide-react'
import features from '../data/features'

/* ─── Hierarchy Definition ─────────────────────────── */
const hierarchy = [
  {
    id: 'values',
    angle: 292.5,
    radius: 300,
    children: [
      { id: 'core_values', angle: 280 },
      { id: 'trailblazer', angle: 305 }
    ]
  },
  {
    id: 'platform',
    angle: 15,
    radius: 460,
    children: [
      { id: 'agentforce_360', angle: -25 },
      { id: 'architecture_meta', angle: -5 },
      { id: 'integration', angle: 15 },
      { id: 'data360', angle: 35 },
      { id: 'reports_dashboards', angle: 55 }
    ]
  },
  {
    id: 'adminsecurity',
    angle: 112.5,
    radius: 360,
    children: [
      { id: 'security_4layer', angle: 100 },
      { id: 'chatter', angle: 125 }
    ]
  },
  {
    id: 'crmcore',
    angle: 202.5,
    radius: 380,
    children: [
      { id: 'lightning_ui', angle: 190 },
      { id: 'crmlifecycle', angle: 215 },
      { id: 'customization', angle: 240 }
    ]
  },
]

const R1 = 150

function getPos(angleDeg, radius) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: Math.cos(rad) * radius, y: Math.sin(rad) * radius }
}

/* ─── OrbitLines (นำ Static Dots ออกแล้ว) ────────────────────────────── */
function OrbitLines({ showPrimary, expandedPrimary }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      viewBox="-500 -500 1000 1000"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00A1E0" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#00A1E0" stopOpacity="0" />
        </radialGradient>
        <filter id="lineGlow">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-blue-500/5 dark:text-blue-400/5" />
        </pattern>
      </defs>

      <rect x="-500" y="-500" width="1000" height="1000" fill="url(#grid)" />
      <circle cx="0" cy="0" r="320" fill="url(#hubGlow)" />

      <AnimatePresence>
        {showPrimary && hierarchy.map((parent) => {
          const pPos = getPos(parent.angle, R1)
          const pFeat = features[parent.id]

          return (
            <motion.g
              key={parent.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <line x1="0" y1="0" x2={pPos.x} y2={pPos.y} stroke={pFeat?.accentFrom} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />

              {expandedPrimary[parent.id] && parent.children.map((child, idx) => {
                const cPos = getPos(child.angle, parent.radius)
                const cFeat = features[child.id]

                return (
                  <motion.g key={child.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <line x1={pPos.x} y1={pPos.y} x2={cPos.x} y2={cPos.y} stroke={cFeat?.accentFrom} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />

                    {/* ขยับเฉพาะจุดวิ่ง (Animated Flow) เท่านั้น */}
                    <circle r="3" fill={cFeat?.accentFrom} filter="url(#lineGlow)">
                      <animateMotion
                        dur="4s"
                        begin={`${idx * 0.8}s`}
                        repeatCount="indefinite"
                        path={`M0,0 L${pPos.x},${pPos.y} L${cPos.x},${cPos.y}`}
                      />
                      <animate attributeName="opacity" values="0;1;1;0" dur="4s" begin={`${idx * 0.8}s`} repeatCount="indefinite" />
                    </circle>
                  </motion.g>
                )
              })}

              {!expandedPrimary[parent.id] && (
                <circle r="3" fill={pFeat?.accentFrom} filter="url(#lineGlow)">
                  <animateMotion dur="3s" repeatCount="indefinite" path={`M0,0 L${pPos.x},${pPos.y}`} />
                  <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite" />
                </circle>
              )}
            </motion.g>
          )
        })}
      </AnimatePresence>
    </svg>
  )
}

/* ─── Main Component (UI คงเดิม) ──────────────────────────────────────────── */
export default function SolutionView({ onBack, onNodeClick, onViewExample }) {
  const [showPrimary, setShowPrimary] = useState(false)
  const [expandedPrimary, setExpandedPrimary] = useState({
    values: false, platform: false, adminsecurity: false, crmcore: false
  })

  const handleHubClick = () => {
    if (showPrimary) {
      setShowPrimary(false)
      setExpandedPrimary({ values: false, platform: false, adminsecurity: false, crmcore: false })
    } else {
      setShowPrimary(true)
    }
  }

  const handlePrimaryClick = (id) => {
    setExpandedPrimary(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <motion.div
      className="w-full h-full flex flex-col items-center justify-center relative bg-transparent pt-16 overflow-hidden"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <div className="absolute top-20 left-6 md:left-10 z-[60]">
        <button onClick={onBack} className="flex items-center gap-2 text-sf-text-muted hover:text-sf-blue bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-full px-4 py-2 border border-gray-200/60 shadow-sm cursor-pointer transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back</span>
        </button>
      </div>

      <div className="absolute top-16 left-1/2 -translate-x-1/2 text-center z-10 w-full px-4 pointer-events-none">
        <h1 className="text-2xl md:text-4xl font-black text-sf-navy dark:text-white mb-1">Salesforce Solution Map</h1>
        <p className="text-xs md:text-sm text-sf-text-muted dark:text-gray-400 font-bold tracking-widest uppercase opacity-70">Interactive Mind Map</p>
      </div>

      <div className="relative w-[1000px] h-[1000px] flex items-center justify-center scale-75 md:scale-90 lg:scale-100">
        <OrbitLines showPrimary={showPrimary} expandedPrimary={expandedPrimary} />

        <motion.button
          className="absolute z-50 w-32 h-32 md:w-36 md:h-36 rounded-full bg-[#00A1E0] shadow-[0_0_40px_rgba(0,161,224,0.3)] flex flex-col items-center justify-center text-center border-4 border-white dark:border-slate-800 outline-none cursor-pointer group"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={handleHubClick}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
          <Cloud className="w-10 h-10 md:w-12 md:h-12 text-white mb-1 transition-transform group-hover:scale-110" strokeWidth={2} />
          <span className="text-white font-black text-sm md:text-base tracking-tight leading-none">Salesforce</span>
        </motion.button>

        <AnimatePresence>
          {showPrimary && hierarchy.map((parent, i) => {
            const { x, y } = getPos(parent.angle, R1)
            const feat = features[parent.id]
            const Icon = feat?.icon

            return (
              <motion.div
                key={parent.id}
                className="absolute z-40"
                initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                animate={{ x, y, scale: 1, opacity: 1 }}
                exit={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                transition={{ delay: i * 0.05, type: 'spring', stiffness: 100 }}
              >
                <button className="relative flex flex-col items-center group bg-transparent border-0 outline-none cursor-pointer" onClick={() => handlePrimaryClick(parent.id)}>
                  <div
                    className="w-16 h-16 md:w-20 md:h-20 rounded-[20%] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 relative"
                    style={{
                      backgroundColor: `${feat?.accentFrom}15`,
                      border: `2px solid ${feat?.accentFrom}50`,
                      boxShadow: `0 8px 24px -6px ${feat?.accentFrom}40`
                    }}
                  >
                    <div className="w-10 h-10 md:w-13 md:h-13 rounded-[20%] flex items-center justify-center shadow-md" style={{ background: `linear-gradient(135deg, ${feat?.accentFrom}, ${feat?.accentTo})` }}>
                      {Icon && <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" strokeWidth={2} />}
                    </div>
                    {!expandedPrimary[parent.id] && (
                      <span className="absolute -right-1 -top-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: feat?.accentFrom }}></span>
                        <span className="relative inline-flex rounded-full h-4 w-4" style={{ backgroundColor: feat?.accentFrom }}></span>
                      </span>
                    )}
                  </div>
                  <span className="mt-2 text-[10px] md:text-[11px] font-bold text-center w-32 leading-tight dark:text-gray-200" style={{ color: expandedPrimary[parent.id] ? feat?.accentFrom : '' }}>
                    {feat?.title}
                  </span>
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>

        <AnimatePresence>
          {hierarchy.map(parent =>
            expandedPrimary[parent.id] && parent.children.map((child, ci) => {
              const { x, y } = getPos(child.angle, parent.radius)
              const feat = features[child.id]
              const Icon = feat?.icon

              return (
                <motion.div
                  key={child.id}
                  className="absolute z-30"
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{ x, y, scale: 1, opacity: 1 }}
                  exit={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  transition={{ delay: ci * 0.05, type: 'spring', stiffness: 100 }}
                >
                  <button className="flex flex-col items-center group bg-transparent border-0 outline-none cursor-pointer" onClick={() => onNodeClick(child.id)}>
                    <div
                      className="w-16 h-16 md:w-20 md:h-20 rounded-[20%] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${feat?.accentFrom}10`,
                        border: `1px solid ${feat?.accentFrom}40`,
                        boxShadow: `0 8px 24px -6px ${feat?.accentFrom}30`
                      }}
                    >
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-[20%] flex items-center justify-center shadow-md" style={{ background: `linear-gradient(135deg, ${feat?.accentFrom}, ${feat?.accentTo})` }}>
                        {Icon && <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={2} />}
                      </div>
                    </div>
                    <span className="mt-2 text-[11px] md:text-xs font-black text-center whitespace-nowrap" style={{ color: feat?.accentFrom }}>
                      {feat?.title}
                    </span>
                  </button>
                </motion.div>
              )
            })
          )}
        </AnimatePresence>
      </div>

      {/* Floating View Example CTA */}
      <motion.div
        className="fixed bottom-8 right-8 z-[60]"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, type: 'spring' }}
      >
        <motion.button
          onClick={onViewExample}
          className="relative group flex items-center gap-3 bg-gradient-to-r from-sf-blue to-cyan-500 text-white font-bold px-7 py-3.5 rounded-full shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 overflow-hidden border-0 outline-none cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
          <div className="relative z-10 flex items-center gap-3">
            <Eye className="w-5 h-5" />
            <span className="text-sm md:text-base">View Summary</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  )
}