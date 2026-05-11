import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, PlayCircle, Lightbulb } from 'lucide-react'
import features from '../data/features'

/* ─── Variants ────────────────────────────────────────────────── */
const backdropV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

const modalV = {
  hidden: { opacity: 0, scale: 0.85, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 120, damping: 16, delay: 0.05 },
  },
  exit: { opacity: 0, scale: 0.9, y: 20, transition: { duration: 0.2 } },
}

const bulletV = {
  hidden: { opacity: 0, x: -16 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.25 + i * 0.08, type: 'spring', stiffness: 100, damping: 14 },
  }),
}

/* ─── Component ───────────────────────────────────────────────── */
export default function FeatureModal({ featureId, onClose }) {
  const [showExample, setShowExample] = useState(false)
  const feat = features[featureId]
  if (!feat) return null

  const Icon = feat.icon

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      variants={backdropV}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Card */}
      <motion.div
        className="relative w-full max-w-lg max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 flex flex-col"
        variants={modalV}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        {/* Top accent bar */}
        <div
          className="h-1.5 w-full"
          style={{ background: `linear-gradient(90deg, ${feat.accentFrom}, ${feat.accentTo})` }}
        />

        {/* Close button */}
        <motion.button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100/80 dark:bg-slate-800/80 hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer border-0 outline-none transition-colors z-10"
          whileHover={{ rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Close modal"
        >
          <X className="w-4.5 h-4.5 text-gray-600 dark:text-gray-300" strokeWidth={2} />
        </motion.button>

        <div className="px-7 md:px-9 pt-7 pb-8 overflow-y-auto flex-1">
          {/* Header */}
          <div className="flex items-center gap-4 mb-5">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${feat.accentFrom}, ${feat.accentTo})`,
                boxShadow: `0 8px 24px -6px ${feat.accentFrom}40`,
              }}
            >
              <Icon className="w-7 h-7 text-white" strokeWidth={1.8} />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-extrabold text-sf-navy dark:text-white leading-tight">
                {feat.title}
              </h2>
              {feat.subtitle && (
                <span
                  className="text-xs font-bold tracking-[0.12em] uppercase"
                  style={{ color: feat.accentFrom }}
                >
                  {feat.subtitle}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm md:text-[15px] text-sf-text-muted dark:text-gray-300 leading-relaxed mb-6">
            {feat.description}
          </p>

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent mb-5" />

          {/* Bullets */}
          <ul className="flex flex-col gap-3.5">
            {feat.bullets.map((b, i) => {
              const BIcon = b.icon
              return (
                <motion.li
                  key={i}
                  className="flex items-start gap-3"
                  variants={bulletV}
                  initial="hidden"
                  animate="visible"
                  custom={i}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: `linear-gradient(135deg, ${feat.accentFrom}12, ${feat.accentTo}12)`,
                      border: `1px solid ${feat.accentFrom}20`,
                    }}
                  >
                    <BIcon
                      className="w-4.5 h-4.5"
                      style={{ color: feat.accentFrom }}
                      strokeWidth={2}
                    />
                  </div>
                  <span className="text-sm md:text-[15px] text-sf-text dark:text-gray-200 font-medium leading-relaxed pt-1.5">
                    {b.text}
                  </span>
                </motion.li>
              )
            })}
          </ul>

          {/* Example Toggle Button */}
          <div className="mt-8 flex justify-center">
            <motion.button
              onClick={() => setShowExample(!showExample)}
              className="flex items-center gap-2 text-sm font-bold text-white px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-shadow border-0 outline-none cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${feat.accentFrom}, ${feat.accentTo})`
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {showExample ? 'Hide Example' : 'View Example'}
              <PlayCircle className="w-4.5 h-4.5" />
            </motion.button>
          </div>

          {/* Example Box */}
          <AnimatePresence>
            {showExample && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="overflow-hidden"
              >
                <div 
                  className="p-5 rounded-2xl border"
                  style={{
                    background: `linear-gradient(135deg, ${feat.accentFrom}08, ${feat.accentTo}08)`,
                    borderColor: `${feat.accentFrom}30`
                  }}
                >
                  {feat.image ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-xl overflow-hidden shadow-lg border border-white/20"
                    >
                      <img 
                        src={feat.image} 
                        alt={feat.title} 
                        className="w-full h-auto object-contain bg-slate-50 dark:bg-slate-800"
                        loading="lazy"
                      />
                    </motion.div>
                  ) : (
                    <p className="text-sm text-sf-text-muted dark:text-gray-400 leading-relaxed">
                      นี่คือพื้นที่สำหรับใส่ตัวอย่างการทำงานและประโยชน์ของ <strong>{feat.title}</strong> 
                      ช่วยให้ผู้ใช้งานเห็นภาพชัดเจนยิ่งขึ้นว่า {feat.title} ช่วยยกระดับการทำงานได้อย่างไร
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}
