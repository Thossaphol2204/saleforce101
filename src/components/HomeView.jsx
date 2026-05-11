import { motion } from 'framer-motion'
import { ArrowRight, Cloud, Database, Users, Zap, ShieldCheck } from 'lucide-react'

const containerV = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
  exit: { opacity: 0, x: -50, transition: { duration: 0.4 } },
}

const itemV = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 14 } }
}

const floatAnimation = {
  y: [0, -15, 0],
  transition: {
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut"
  }
}

export default function HomeView({ onStart }) {
  return (
    <motion.div
      className="w-full h-full flex flex-col md:flex-row items-center justify-center relative bg-transparent px-6 md:px-12 lg:px-24 max-w-[90rem] mx-auto gap-12 lg:gap-24 pt-16"
      variants={containerV}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Left side: Text & CTA */}
      <div className="flex-1 flex flex-col items-start justify-center pt-10 md:pt-0 z-10 w-full md:w-1/2">
        
        <motion.div variants={itemV} className="mb-6 flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/50 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-sf-blue animate-pulse" />
          <span className="text-xs font-bold text-sf-blue dark:text-cyan-400 tracking-wide">Salesforce Transformation</span>
        </motion.div>

        <motion.h1 variants={itemV} className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-sf-navy dark:text-white tracking-tight leading-[1.1] mb-2 transition-colors">
          Presentation
        </motion.h1>
        
        <motion.div variants={itemV} className="mb-6">
          <span className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#06b6d4]" style={{ backgroundSize: '200% auto', animation: 'gradient-text-shift 3s ease infinite' }}>
            Salesforce 101
          </span>
        </motion.div>

        <motion.h3 variants={itemV} className="text-xs md:text-sm font-bold tracking-[0.2em] text-gray-400 dark:text-gray-500 uppercase mb-4">
          Problem to Solution Flow
        </motion.h3>

        <motion.p variants={itemV} className="text-sf-text-muted dark:text-gray-300 text-base md:text-lg max-w-lg leading-relaxed mb-8 transition-colors">
          โปรเจกต์นี้สรุปปัญหาที่องค์กรเจอก่อนใช้ Salesforce และแสดงวิธีแก้แบบเป็นขั้นตอนเดียวกันกับ flow เดิมของโค้ด เพื่อใช้พรีเซนต์ได้คมชัดและเล่าง่ายขึ้น
        </motion.p>

        <motion.div variants={itemV}>
          <motion.button
            onClick={onStart}
            className="flex items-center gap-3 bg-gradient-to-r from-sf-blue to-[#06b6d4] text-white font-bold text-base px-8 py-3.5 rounded-2xl shadow-[0_10px_20px_rgba(0,161,224,0.3)] hover:shadow-[0_15px_30px_rgba(0,161,224,0.4)] transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Start
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>

      {/* Right side: Abstract / Image area */}
      <div className="flex-1 flex items-center justify-center relative mt-16 md:mt-0 w-full md:w-1/2 z-10">
        <motion.div 
          className="relative w-full max-w-[500px] aspect-video md:aspect-[4/3] rounded-[2rem] bg-white/40 dark:bg-slate-800/40 backdrop-blur-xl border border-white/60 dark:border-slate-700/50 shadow-[0_30px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_30px_60px_rgba(0,0,0,0.3)] flex items-center justify-center overflow-hidden group transition-colors"
          variants={itemV}
          animate={floatAnimation}
        >
          {/* Inner decorative gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 to-purple-100/30 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative flex flex-col items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-sf-blue to-cyan-400 flex items-center justify-center shadow-xl shadow-blue-500/30 relative z-10">
              <Cloud className="w-12 h-12 text-white" fill="currentColor" />
            </div>
            
            {/* Orbiting abstract icons */}
            <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-blue-200/50 dark:border-blue-700/30 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 p-2 rounded-full shadow-md border border-gray-100 dark:border-slate-700 text-purple-500">
                <Database className="w-4 h-4" />
              </div>
              <div className="absolute top-1/2 -right-3 -translate-y-1/2 bg-white dark:bg-slate-800 p-2 rounded-full shadow-md border border-gray-100 dark:border-slate-700 text-cyan-500">
                <Users className="w-4 h-4" />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-800 p-2 rounded-full shadow-md border border-gray-100 dark:border-slate-700 text-yellow-500">
                <Zap className="w-4 h-4" />
              </div>
              <div className="absolute top-1/2 -left-3 -translate-y-1/2 bg-white dark:bg-slate-800 p-2 rounded-full shadow-md border border-gray-100 dark:border-slate-700 text-green-500">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </motion.div>
          </div>
          
          {/* Mock Video / Progress Bar at bottom */}
          <div className="absolute bottom-4 left-6 right-6 h-1.5 bg-gray-200/50 dark:bg-slate-700/50 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-sf-blue to-purple-500" 
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </motion.div>

        {/* Decorative background blur behind the card */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-400/20 blur-[80px] rounded-full z-0 pointer-events-none" />
      </div>
      
    </motion.div>
  )
}
