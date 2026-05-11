import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, User, AlertTriangle, ArrowLeft } from 'lucide-react'
import businessImage from '../pic/left.jpg'
import customerImage from '../pic/right.jpg'

const containerV = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } },
}

const itemV = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
}

export default function PreProblemView({ onNext, onBack }) {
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
          <span className="text-sm font-medium">Back to Intro</span>
        </motion.button>
      </motion.div>

      <motion.div variants={itemV} className="text-center mb-16 z-10 mt-10 md:mt-0">
        <h1 className="text-3xl md:text-5xl font-extrabold text-sf-navy dark:text-white mb-4">
          The Business & Customer Landscape
        </h1>
        <p className="text-sf-text-muted dark:text-gray-400 max-w-xl mx-auto">
          ธุรกิจและลูกค้าอยู่ในระบบเดียวกัน แต่ข้อมูลและประสบการณ์ยังไม่เชื่อมกันจริง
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

        {/* Connection Line (Dashed) */}
        <div className="absolute top-1/2 left-[22%] right-[22%] -translate-y-1/2 border-t-2 border-dashed border-gray-300 dark:border-gray-600 -z-10" />

        {/* The Problem (Center Button) */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
          variants={itemV}
        >
          <motion.button
            onClick={onNext}
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-red-500 to-red-600 shadow-[0_10px_30px_rgba(239,68,68,0.4)] flex flex-col items-center justify-center border-[6px] border-white dark:border-[#0b1120] group cursor-pointer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <AlertTriangle className="w-7 h-7 sm:w-8 sm:h-8 md:w-12 md:h-12 text-white mb-1 group-hover:rotate-12 transition-transform" />
            <span className="text-white font-bold text-[11px] sm:text-xs md:text-base">Pain Points</span>
            <span className="text-red-200 text-[9px] md:text-[10px] uppercase tracking-wider mt-1 font-semibold group-hover:text-white transition-colors">Click to inspect</span>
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

      <AnimatePresence>
        {showBusinessDetail && (
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            className="absolute left-0 top-16 bottom-0 z-20 w-[24%] min-w-[220px] bg-white/92 dark:bg-slate-800/92 backdrop-blur border-r border-blue-200/70 dark:border-blue-700/50 shadow-lg p-4 md:p-5 pt-28 text-left flex flex-col overflow-y-auto"
          >
            <h3 className="text-sm font-extrabold text-sf-navy dark:text-white uppercase tracking-wide mb-1.5">Business Pain</h3>
            <img
              src={businessImage}
              alt="Business side illustration"
              className="w-full h-48 object-contain rounded-xl border border-blue-100 dark:border-blue-800/50 mb-3 bg-white"
            />
            <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed space-y-2.5 pb-6">
              <p className="font-semibold text-sf-navy dark:text-white">ธุรกิจในปัจจุบันมีความสัมพันธ์กับลูกค้าแบบ:</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>ไม่เน้นแค่ปิดการขาย แต่เน้นความพึงพอใจเพื่อสร้าง Loyalty และ Brand Advocate</li>
                <li>ยึดแนวคิด Customer-Centric ใช้ Data หา Insight เพื่อแก้ Pain Point เฉพาะลูกค้า</li>
                <li>ทำ Omni-channel ให้ทุกช่องทางเป็นประสบการณ์เดียวแบบไร้รอยต่อ</li>
              </ul>
              <p className="font-semibold text-sf-navy dark:text-white">รูปแบบความสัมพันธ์ที่พบบ่อย:</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Subscription</li>
                <li>Co-Creation</li>
                <li>Community-Based</li>
              </ul>
              <p className="font-semibold text-sf-navy dark:text-white">แต่การทำงานแยกเป็นแผนก:</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>ฝ่ายขาย</li>
                <li>การตลาด</li>
                <li>บริการลูกค้าใช้ข้อมูลคนละชุด ทำให้ติดตามลูกค้าไม่ต่อเนื่อง งานซ้ำซ้อน และตัดสินใจช้า</li>
              </ul>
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
            <h3 className="text-sm font-extrabold text-sf-navy dark:text-white uppercase tracking-wide mb-1.5">Customer Impact</h3>
            <img
              src={customerImage}
              alt="Customer side illustration"
              className="w-full h-48 object-contain rounded-xl border border-purple-100 dark:border-purple-800/50 mb-3 bg-white"
            />
            <div className="text-xs md:text-sm text-gray-600 dark:text-gray-300 leading-relaxed space-y-2.5 pb-6">
              <p className="font-semibold text-sf-navy dark:text-white">ลูกค้าแบ่งตาม Business Model:</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>B2C (Business to Consumer)</li>
                <li>B2B (Business to Business)</li>
                <li>B2B2C (Business to Business to Consumer)</li>
              </ul>
              <p className="font-semibold text-sf-navy dark:text-white">องค์ประกอบเชิงลึกที่ต้องพิจารณา:</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>ระดับ Loyalty เพื่อเลือกวิธีดูแลที่เหมาะสม</li>
                <li>ความสัมพันธ์กับองค์กร เพื่อแยกลูกค้าภายในและภายนอก</li>
                <li>บทบาทในการตัดสินใจ เพื่อคุยให้ตรงคนที่มีอำนาจจริง</li>
              </ul>
              <p>
                เมื่อองค์ประกอบและบทบาทในกระบวนการตัดสินใจมีจำนวนมาก ความคลาดเคลื่อนจึงเกิดขึ้นได้ง่าย ทั้งในมุมข้อมูลและการสื่อสาร
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
