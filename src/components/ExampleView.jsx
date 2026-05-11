import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  Eye,
  Monitor,
  Rocket,
  Blocks,
  Server,
  Users,
  ChevronRight,
  Sparkles,
  Zap,
  Shield,
  Award,
  TrendingUp,
  Settings,
  Target,
} from 'lucide-react'

import example1 from '../pic/example1.png'
import example2 from '../pic/example2.png'
import example3 from '../pic/example3.webp'
import example4 from '../pic/example4.png'

/* ─── Content Data ────────────────────────────────── */
const insights = [
  {
    id: 'not-just-sales',
    num: '01',
    title: 'Salesforce ไม่ได้มีไว้สำหรับ "งานขาย" เท่านั้น',
    icon: Rocket,
    color: '#2563EB',
    bullets: [
      { icon: Target, text: 'ครอบคลุมทั้ง Sales, Marketing, Service และ Analytics' },
      { icon: Users, text: 'Customer 360: ทุกแผนกเห็นข้อมูลลูกค้าตรงกัน' },
      { icon: TrendingUp, text: 'เป็น Business Platform ไม่ใช่แค่ระบบ CRM' },
    ],
  },
  {
    id: 'low-code',
    num: '02',
    title: 'จุดเด่นเรื่อง Low-Code Technology',
    icon: Blocks,
    color: '#16A34A',
    bullets: [
      { icon: Zap, text: 'สร้างแอปได้เร็วด้วย Drag-and-Drop' },
      { icon: Settings, text: 'ปรับปรุงระบบได้ทันทีตามความต้องการ (Agility)' },
      { icon: Users, text: 'Business User ทำเองได้ ลดภาระ IT' },
    ],
  },
  {
    id: 'why-salesforce',
    num: '03',
    title: 'ทำไมต้องใช้ Salesforce แทนที่จะเขียนระบบเอง?',
    icon: Server,
    color: '#F59E0B',
    bullets: [
      { icon: Shield, text: 'Infrastructure พร้อมใช้: Server + Security จัดการให้หมด' },
      { icon: Award, text: 'Best Practices จากบริษัทชั้นนำทั่วโลก' },
    ],
  },
  {
    id: 'challenges',
    num: '04',
    title: 'ความท้าทายและการนำไปใช้จริง',
    icon: Users,
    color: '#DC2626',
    bullets: [
      { icon: Users, text: 'Change Management: ปรับ "คน" และ "กระบวนการ" ให้เข้ากับระบบ' },
      { icon: Rocket, text: 'เริ่มจาก Small Win ที่เห็นผลเร็ว แล้วค่อยขยาย' },
    ],
  },
]

const exampleImages = [
  { id: 'ex1', image: example1, title: 'Salesforce Dashboard' },
  { id: 'ex2', image: example2, title: 'Salesforce Workflow' },
  { id: 'ex3', image: example3, title: 'Salesforce Interface' },
  { id: 'ex4', image: example4, title: 'Salesforce Example' },
]

/* ─── Animations ──────────────────────────────────── */
const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  exit: { opacity: 0 },
}

const itemV = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
}

/* ─── Component ───────────────────────────────────── */
export default function ExampleView({ onBack }) {
  const [lightbox, setLightbox] = useState(null)
  const lightboxItem = lightbox ? exampleImages.find(e => e.id === lightbox) : null

  return (
    <motion.div
      className="w-full h-full relative bg-transparent pt-24 pb-16 flex flex-col items-center overflow-y-auto overflow-x-hidden"
      variants={containerV}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Decorative blurs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-cyan-500/10 dark:bg-cyan-900/20 blur-[120px] rounded-full" />
        <div className="absolute top-[40%] right-[-8%] w-[400px] h-[400px] bg-green-500/5 dark:bg-green-900/10 blur-[100px] rounded-full" />
      </div>

      {/* Top Bar */}
      <div className="w-full max-w-5xl mx-auto px-6 lg:px-12 z-40 mb-8 flex justify-between items-center">
        <motion.button
          onClick={onBack}
          className="group flex items-center gap-2.5 px-5 py-2.5 bg-white/70 dark:bg-slate-800/70 hover:bg-white dark:hover:bg-slate-800 backdrop-blur-xl border border-gray-200/50 dark:border-slate-700/50 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
          whileTap={{ scale: 0.95 }}
          variants={itemV}
        >
          <ArrowLeft className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-sf-blue transition-colors" />
          <span className="text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-sf-blue transition-colors">Back to Map</span>
        </motion.button>

        <motion.div variants={itemV} className="hidden md:flex items-center gap-3 px-5 py-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 rounded-full">
          <Monitor className="w-4 h-4 text-sf-blue animate-pulse" />
          <span className="text-xs font-black uppercase tracking-widest text-sf-blue dark:text-cyan-400">Salesforce In Action</span>
        </motion.div>
      </div>

      {/* Hero Title */}
      <motion.div variants={itemV} className="text-center mb-14 z-10 px-6">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-sf-navy dark:text-white tracking-tight leading-[1.1] mb-4">
          Why <span className="text-transparent bg-clip-text bg-gradient-to-r from-sf-blue to-cyan-400">Salesforce?</span>
        </h1>
        <p className="text-sf-text-muted dark:text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
          สรุปข้อดีและข้อมูลสำคัญที่ควรรู้เกี่ยวกับ Salesforce พร้อมตัวอย่างหน้าจอจริง
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="w-full max-w-5xl mx-auto px-6 lg:px-12 z-10 flex flex-col gap-10">

        {/* ─── Insight Cards ─── */}
        {insights.map((insight, idx) => {
          const Icon = insight.icon
          return (
            <motion.div
              key={insight.id}
              variants={itemV}
              className="group relative bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-white/60 dark:border-slate-700/50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Left accent bar */}
              <div className="absolute top-0 left-0 w-1.5 h-full" style={{ backgroundColor: insight.color }} />

              <div className="p-7 md:p-9 pl-9 md:pl-12">
                {/* Header */}
                <div className="flex items-start gap-5 mb-5">
                  <div
                    className="w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    style={{ background: `linear-gradient(135deg, ${insight.color}, ${insight.color}CC)` }}
                  >
                    <Icon className="w-7 h-7 text-white" strokeWidth={1.8} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1.5">
                      <span
                        className="text-[11px] font-black tracking-widest uppercase px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: `${insight.color}15`, color: insight.color }}
                      >
                        {insight.num}
                      </span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-extrabold text-sf-navy dark:text-white leading-tight">
                      {insight.title}
                    </h2>
                  </div>
                </div>



                {/* Bullets */}
                <div className="flex flex-col gap-3 pl-0 md:pl-[76px]">
                  {insight.bullets.map((b, bi) => {
                    const BIcon = b.icon
                    return (
                      <motion.div
                        key={bi}
                        className="flex items-start gap-3.5"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: bi * 0.08 }}
                        viewport={{ once: true }}
                      >
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                          style={{
                            background: `linear-gradient(135deg, ${insight.color}15, ${insight.color}08)`,
                            border: `1px solid ${insight.color}25`,
                          }}
                        >
                          <BIcon className="w-4 h-4" style={{ color: insight.color }} strokeWidth={2} />
                        </div>
                        <span className="text-[14px] md:text-[15px] text-sf-text dark:text-gray-200 font-medium leading-relaxed pt-1">
                          {b.text}
                        </span>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          )
        })}

        {/* ─── Divider ─── */}
        <motion.div variants={itemV} className="flex items-center gap-4 py-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-slate-700 to-transparent" />
          <div className="flex items-center gap-2.5 px-5 py-2 rounded-full bg-slate-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700">
            <Eye className="w-4 h-4 text-sf-blue" />
            <span className="text-xs font-black uppercase tracking-widest text-sf-navy dark:text-white">ตัวอย่างหน้าจอจริง</span>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-slate-700 to-transparent" />
        </motion.div>

        {/* ─── Screenshot Gallery ─── */}
        <motion.div variants={containerV} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exampleImages.map((item) => (
            <motion.div
              key={item.id}
              variants={itemV}
              className="group relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/60 dark:border-slate-700/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 cursor-pointer"
              onClick={() => setLightbox(item.id)}
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <span className="flex items-center gap-2 text-white text-sm font-bold bg-white/20 backdrop-blur-md rounded-full px-4 py-2">
                    <Eye className="w-4 h-4" />
                    Click to Expand
                  </span>
                </div>
              </div>
              <div className="p-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sf-blue to-cyan-400 flex items-center justify-center shadow-sm shrink-0">
                  <Sparkles className="w-4 h-4 text-white" strokeWidth={2} />
                </div>
                <span className="text-sm font-bold text-sf-navy dark:text-white">{item.title}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && lightboxItem && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setLightbox(null)}
            />
            <motion.div
              className="relative w-full max-w-5xl max-h-[90vh] z-10 rounded-3xl overflow-hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 shadow-2xl flex flex-col"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            >
              <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-sf-blue to-cyan-400" />
              <div className="flex items-center justify-between px-6 md:px-8 py-4 border-b border-gray-100 dark:border-slate-800 shrink-0">
                <h2 className="text-lg md:text-xl font-extrabold text-sf-navy dark:text-white">{lightboxItem.title}</h2>
                <motion.button
                  onClick={() => setLightbox(null)}
                  className="w-10 h-10 rounded-full bg-gray-100/80 dark:bg-slate-800/80 hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer border-0 outline-none transition-colors"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="text-gray-600 dark:text-gray-300 text-lg font-bold">✕</span>
                </motion.button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 dark:border-slate-700">
                  <img src={lightboxItem.image} alt={lightboxItem.title} className="w-full h-auto object-contain bg-slate-50 dark:bg-slate-800" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
