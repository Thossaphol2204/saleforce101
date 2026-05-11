import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, User, Cloud, ArrowLeft, Zap, CheckCircle2, TrendingUp, Globe, Sparkles } from 'lucide-react'

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } },
}

const itemV = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
}

export default function ConnectorView({ onExpand, onBack }) {
  const [showBusinessDetail, setShowBusinessDetail] = useState(false)
  const [showCustomerDetail, setShowCustomerDetail] = useState(false)

  return (
    <motion.div
      className="w-full h-full flex flex-col items-center justify-center relative bg-transparent px-6 md:px-12 pt-16"
      variants={containerV}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Back Button */}
      <motion.div
        className="absolute left-1/2 top-[calc(50%+170px)] md:top-[calc(50%+240px)] -translate-x-1/2 z-30"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <motion.button
          onClick={onBack}
          className="flex items-center gap-2 text-sf-text-muted hover:text-sf-blue dark:text-gray-300 dark:hover:text-cyan-400 transition-colors bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-full px-4 py-2 border border-gray-200/60 dark:border-slate-700/60 shadow-sm cursor-pointer"
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Problems</span>
        </motion.button>
      </motion.div>

      {/* Header */}
      <motion.div variants={itemV} className="text-center mb-16 z-10 mt-10 md:mt-0">
        <h1 className="text-3xl md:text-5xl font-extrabold text-sf-navy dark:text-white mb-4">
          Seamless Connection
        </h1>
        <p className="text-sf-text-muted dark:text-gray-400 max-w-xl mx-auto font-medium">
          เชื่อมโยงธุรกิจและลูกค้าเข้าด้วยกันเป็นหนึ่งเดียวด้วยพลังของ Salesforce
        </p>
      </motion.div>

      <div className="relative flex flex-row items-center justify-between w-full max-w-6xl gap-4 md:gap-10 z-10 px-2 md:px-4">

        {/* Business Side */}
        <motion.div variants={itemV} className="flex flex-col items-center flex-1 min-w-0">
          <span className="mb-3 text-[11px] md:text-xs font-extrabold tracking-[0.14em] uppercase text-sf-blue dark:text-cyan-400">
            Business Side
          </span>
          <motion.button
            type="button"
            onClick={() => {
              setShowBusinessDetail((prev) => !prev)
              setShowCustomerDetail(false)
            }}
            className="w-28 h-28 sm:w-36 sm:h-36 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center shadow-xl mb-4 border-4 border-white dark:border-slate-800 relative group cursor-pointer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Building2 className="w-12 h-12 sm:w-14 sm:h-14 md:w-24 md:h-24 text-sf-blue dark:text-blue-400 group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 rounded-full border-2 border-sf-blue/20 animate-[ping_3s_ease-out_infinite]" />
          </motion.button>
        </motion.div>

        {/* Connection Line (Dashed - Now Blue/Cyan) */}
        <div className="absolute top-1/2 left-[22%] right-[22%] -translate-y-1/2 border-t-2 border-dashed border-sf-blue/30 dark:border-cyan-500/30 -z-10" />

        {/* Salesforce Hub (Center Button) */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
          variants={itemV}
        >
          <motion.button
            onClick={onExpand}
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-sf-blue to-cyan-500 shadow-[0_15px_40px_rgba(0,161,224,0.4)] flex flex-col items-center justify-center border-[6px] border-white dark:border-[#0b1120] group cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Cloud className="w-7 h-7 sm:w-8 sm:h-8 md:w-16 md:h-16 text-white mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-white font-black text-[11px] sm:text-xs md:text-xl tracking-tight">Salesforce</span>
            <span className="text-blue-100 text-[4px] md:text-[8px] uppercase tracking-widest mt-1 font-bold group-hover:text-white transition-colors flex items-center gap-1">
              Click to Explore <Zap className="w-2 h-2 text-yellow-300" />
            </span>
          </motion.button>
        </motion.div>

        {/* Customer Side */}
        <motion.div variants={itemV} className="flex flex-col items-center flex-1 min-w-0">
          <span className="mb-3 text-[11px] md:text-xs font-extrabold tracking-[0.14em] uppercase text-purple-600 dark:text-purple-400">
            Customer Side
          </span>
          <motion.button
            type="button"
            onClick={() => {
              setShowCustomerDetail((prev) => !prev)
              setShowBusinessDetail(false)
            }}
            className="w-28 h-28 sm:w-36 sm:h-36 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-purple-50 to-purple-100 dark:from-slate-800 dark:to-slate-700 flex items-center justify-center shadow-xl mb-4 border-4 border-white dark:border-slate-800 relative group cursor-pointer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <User className="w-12 h-12 sm:w-14 sm:h-14 md:w-24 md:h-24 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 rounded-full border-2 border-purple-500/20 animate-[ping_3s_ease-out_infinite_0.5s]" />
          </motion.button>
        </motion.div>

      </div>

      {/* Side Detail Panels (Success Versions) */}
      <AnimatePresence>
        {showBusinessDetail && (
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            className="absolute left-0 top-16 bottom-0 z-20 w-[24%] min-w-[220px] bg-white/92 dark:bg-slate-800/92 backdrop-blur border-r border-blue-200/70 dark:border-blue-700/50 shadow-lg p-4 md:p-5 pt-28 text-left flex flex-col overflow-y-auto"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-sf-blue" />
              <h3 className="text-sm font-extrabold text-sf-navy dark:text-white uppercase tracking-wide">Unified Teams</h3>
            </div>
            <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed space-y-4 pb-6">
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50">
                <p className="font-bold text-sf-blue dark:text-cyan-400 mb-1">Sales Team</p>
                <p>Forecast แม่นยำ เห็น Pipeline แบบ Real-time ปิดดีลได้เร็วขึ้นด้วยข้อมูลที่ครบถ้วน</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50">
                <p className="font-bold text-sf-blue dark:text-cyan-400 mb-1">Service Team</p>
                <p>เห็นประวัติลูกค้าแบบ 360 องศา แก้ปัญหาได้ทันทีโดยไม่ต้องให้ลูกค้าเล่าซ้ำ</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50">
                <p className="font-bold text-sf-blue dark:text-cyan-400 mb-1">Marketing Team</p>
                <p>Target ตรงกลุ่มทุกแคมเปญ เพิ่ม Conversion Rate และลดต้นทุนด้วย AI Insight</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCustomerDetail && (
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            className="absolute right-0 top-16 bottom-0 z-20 w-[24%] min-w-[220px] bg-white/92 dark:bg-slate-800/92 backdrop-blur border-l border-purple-200/70 dark:border-purple-700/50 shadow-lg p-4 md:p-5 pt-28 text-left flex flex-col overflow-y-auto"
          >
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <h3 className="text-sm font-extrabold text-sf-navy dark:text-white uppercase tracking-wide">Customer Success</h3>
            </div>
            <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed space-y-4 pb-6">
              <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800/50">
                <TrendingUp className="w-4 h-4 text-green-600 mb-2" />
                <p className="font-bold text-green-600 dark:text-green-400 mb-1">Loyalty Rate +45%</p>
                <p>ลูกค้ากลับมาซื้อซ้ำมากขึ้นเพราะได้รับประสบการณ์ที่ตรงใจ</p>
              </div>
              <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800/50">
                <Globe className="w-4 h-4 text-blue-600 mb-2" />
                <p className="font-bold text-blue-600 dark:text-blue-400 mb-1">Data 360</p>
                <p>ทุกช่องทางเชื่อมโยงกันเป็นหนึ่งเดียว ไร้รอยต่อระหว่างแบรนด์และลูกค้า</p>
              </div>
              <div className="mt-4 p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 italic">
                <p className="text-xs">"ผมคุยกับพนักงานคนไหนเขาก็รู้ใจผมทันที นี่แหละคือความแตกต่างที่ทำให้ผมเลือกที่นี่"</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}