import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileWarning,
  HeadsetIcon,
  FileSpreadsheet,
  Target,
  Users,
  ArrowRight,
  ArrowLeft,
  AlertOctagon,
  TrendingDown,
  ChevronRight,
  Activity
} from 'lucide-react'

const problems = [
  {
    id: 'data-loss',
    num: '01',
    title: 'Data Loss & Silos',
    subtitle: 'เซลส์ลาออก ข้อมูลหายวับ',
    icon: FileWarning,
    before: 'ข้อมูลถูกจดในสมุด โพสต์อิต หรือซ่อนอยู่ในอีเมลส่วนตัว การทำงานพึ่งพาส่วนบุคคลมากเกินไป พอเซลส์คนเดิมไม่อยู่ ข้อมูลก็หายไปหมด',
    impact: 'ผู้บริหารตามยอดไม่ได้ Forecast ไม่แม่นยำ และต้องเริ่มต้นนับหนึ่งใหม่กับลูกค้าเดิม',
    stat: '-40%',
    statLabel: 'Sales Velocity'
  },
  {
    id: 'disconnected-service',
    num: '02',
    title: 'Disconnected Service',
    subtitle: 'ลูกค้าต้องเล่าปัญหาซ้ำแล้วซ้ำเล่า',
    icon: HeadsetIcon,
    before: 'Facebook, LINE, โทรศัพท์ แต่ละช่องทางทำงานแยกส่วนกัน ไม่มีศูนย์กลางที่เก็บประวัติการสนทนาของลูกค้าคนเดียวกัน',
    impact: 'ลูกค้าหงุดหงิด ประสบการณ์แย่ และมองว่าแบรนด์ไม่เป็นมืออาชีพ นำไปสู่การเปลี่ยนใจไปหาคู่แข่ง',
    stat: '65%',
    statLabel: 'Churn Risk'
  },
  {
    id: 'manual-report',
    num: '03',
    title: 'Manual Reports',
    subtitle: 'ทำ Report เสียเวลาหลายวัน',
    icon: FileSpreadsheet,
    before: 'สิ้นเดือนต้องมานั่งรวมไฟล์ Excel จากหลายแผนก ข้อมูลไม่อัปเดตแบบ Real-time และเสี่ยงต่อการใส่ข้อมูลผิดพลาด',
    impact: 'กว่าผู้บริหารจะเห็นภาพรวมของธุรกิจก็ช้าเกินไป ทำให้ตัดสินใจทางธุรกิจและปรับกลยุทธ์ไม่ทันคู่แข่ง',
    stat: '3 Days',
    statLabel: 'Wasted Time'
  },
  {
    id: 'guesswork-marketing',
    num: '04',
    title: 'Guesswork Marketing',
    subtitle: 'ทำการตลาดแบบหว่านแห',
    icon: Target,
    before: 'ทำแคมเปญโดยไม่มี Data สนับสนุน ไม่รู้พฤติกรรมลูกค้าเชิงลึก ยิงโฆษณาไปหาทุกคนด้วยข้อความเดียวกัน',
    impact: 'สิ้นเปลืองงบประมาณ Conversion ต่ำ และไม่สามารถดึงดูดลูกค้าที่มีโอกาสซื้อสูงได้จริง',
    stat: '70%',
    statLabel: 'Wasted Spend'
  },
  {
    id: 'poor-collaboration',
    num: '05',
    title: 'Poor Collaboration',
    subtitle: 'ทำงานข้ามทีมสะดุด',
    icon: Users,
    before: 'ฝ่ายขายปิดดีลได้ แต่ฝ่ายบริการไม่รู้เรื่อง ไม่มีการส่งต่อข้อมูลที่เป็นระบบ ต้องทักแชทตามงานกันเอง',
    impact: 'ส่งมอบสินค้าล่าช้า เกิดความผิดพลาด และสร้างประสบการณ์ที่เลวร้ายให้กับลูกค้าตั้งแต่เริ่ม',
    stat: 'High',
    statLabel: 'Friction'
  }
]

export default function ProblemView({ onTransform, onBack }) {
  const [activeTab, setActiveTab] = useState(problems[0].id)
  const activeIndex = problems.findIndex(p => p.id === activeTab)
  const activeProblem = problems[activeIndex]

  // Custom keyframes for the shine effect
  const shineKeyframes = `
    @keyframes shine {
      0% { transform: translateX(-100%) skewX(-12deg); }
      100% { transform: translateX(200%) skewX(-12deg); }
    }
  `

  return (
    <motion.div
      className="w-full h-full relative bg-transparent pt-24 pb-12 flex flex-col items-center overflow-y-auto overflow-x-hidden selection:bg-red-500/30"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <style>{shineKeyframes}</style>
      
      {/* Premium Dark Gradient Overlay Effect specific to this view */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-red-600/10 dark:bg-red-900/20 blur-[150px] rounded-full mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-rose-600/10 dark:bg-rose-900/20 blur-[150px] rounded-full mix-blend-multiply dark:mix-blend-screen" />
      </div>

      {/* Top Bar */}
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 z-40 mb-8 flex justify-between items-center relative">
        <motion.button
          onClick={onBack}
          className="group flex items-center gap-2.5 px-5 py-2.5 bg-white/70 dark:bg-slate-800/70 hover:bg-white dark:hover:bg-slate-800 backdrop-blur-xl border border-gray-200/50 dark:border-slate-700/50 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-red-500 transition-colors" />
          <span className="text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-red-500 transition-colors">Back to Intro</span>
        </motion.button>

        <div className="hidden md:flex items-center gap-3 px-5 py-2 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-full">
          <Activity className="w-4 h-4 text-red-500 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-widest text-red-600 dark:text-red-400">Current Business Friction</span>
        </div>
      </div>

      {/* Main Layout Content */}
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 z-10 flex flex-col lg:flex-row gap-12 lg:gap-16 flex-1 min-h-[600px]">
        
        {/* Left Side: Premium Interactive Tabs */}
        <div className="w-full lg:w-5/12 flex flex-col pt-4 lg:pt-8">
          <div className="mb-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              Why Businesses <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-400">Lose Momentum</span>
            </h1>
          </div>

          <div className="flex flex-col gap-3 relative">
            {/* Elegant vertical connecting line */}
            <div className="absolute left-[27px] top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-gray-300 dark:via-slate-700 to-transparent -z-10" />

            {problems.map((prob) => {
              const isActive = activeTab === prob.id
              const Icon = prob.icon

              return (
                <button
                  key={prob.id}
                  onClick={() => setActiveTab(prob.id)}
                  className={`relative flex items-center gap-5 w-full p-4 rounded-2xl transition-all duration-500 text-left group ${
                    isActive 
                      ? 'bg-white/95 dark:bg-slate-800/95 shadow-[0_8px_30px_rgba(220,38,38,0.12)] border border-red-100 dark:border-red-900/40 scale-[1.02]' 
                      : 'hover:bg-white/60 dark:hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  {/* Status Indicator */}
                  <div className="relative flex items-center justify-center w-6 h-6 shrink-0">
                    <div className={`absolute inset-0 rounded-full transition-all duration-500 ${isActive ? 'bg-red-500 scale-100 opacity-20 animate-ping' : 'scale-0 opacity-0'}`} />
                    <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 z-10 ${isActive ? 'bg-red-600 dark:bg-red-500 shadow-[0_0_10px_rgba(220,38,38,0.8)]' : 'bg-gray-300 dark:bg-slate-600 group-hover:bg-red-300'}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-black tracking-widest uppercase transition-colors duration-300 ${isActive ? 'text-red-500' : 'text-slate-400 dark:text-slate-500'}`}>
                        {prob.num}
                      </span>
                      <h3 className={`text-base md:text-lg font-bold truncate transition-colors duration-300 ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200'}`}>
                        {prob.title}
                      </h3>
                    </div>
                    {/* Expandable subtitle */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-1 text-sm font-medium text-red-600/80 dark:text-red-400/80">
                            {prob.subtitle}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  {isActive && (
                    <motion.div layoutId="activeTabIndicator" className="w-1.5 h-8 bg-red-500 rounded-full absolute -right-0.5" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Side: Bento Box Detail View */}
        <div className="w-full lg:w-7/12 h-full min-h-[500px] flex flex-col pt-4 lg:pt-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProblem.id}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: { opacity: 0, filter: 'blur(8px)' },
                visible: { 
                  opacity: 1, 
                  filter: 'blur(0px)',
                  transition: { staggerChildren: 0.15, delayChildren: 0.1, duration: 0.4 } 
                },
                exit: { opacity: 0, scale: 0.98, filter: 'blur(5px)', transition: { duration: 0.2 } }
              }}
              className="w-full relative"
            >
              {/* Massive background number (Hollow Stroke Style) */}
              <motion.div 
                className="absolute -top-16 -right-10 text-[280px] font-black select-none z-0 tracking-tighter pointer-events-none opacity-20 dark:opacity-40"
                style={{ 
                  WebkitTextStroke: '3px currentColor',
                  color: 'transparent',
                  WebkitTextFillColor: 'transparent',
                }}
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { opacity: 0.2, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
                  exit: { opacity: 0 }
                }}
              >
                {activeProblem.num}
              </motion.div>

              {/* Bento Grid Layout */}
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Header Card (Spans full width) */}
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
                  }}
                  className="md:col-span-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 dark:border-slate-700/50 shadow-xl rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 group overflow-hidden relative"
                >
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500" />
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-red-50 to-rose-100 dark:from-red-900/40 dark:to-rose-900/20 border border-red-100 dark:border-red-800/30 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    <activeProblem.icon className="w-8 h-8 text-red-600 dark:text-red-400" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-300">
                      {activeProblem.subtitle}
                    </h2>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">
                      <AlertOctagon className="w-3.5 h-3.5 text-red-500" />
                      Core Issue
                    </div>
                  </div>
                </motion.div>

                {/* Reality Box (Before) */}
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
                  }}
                  className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-red-100 dark:border-red-900/30 shadow-lg rounded-3xl p-7 relative overflow-hidden group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-rose-400" />
                  <h3 className="text-sm font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" /> The Reality
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed font-medium">
                    {activeProblem.before}
                  </p>
                </motion.div>

                {/* Impact Box (Stat) */}
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
                  }}
                  className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-black dark:to-slate-900 shadow-xl rounded-3xl p-7 relative overflow-hidden flex flex-col justify-between group hover:shadow-[0_20px_50px_rgba(220,38,38,0.2)] hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Diagonal Shine Effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:animate-[shine_1.5s_ease-out] bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 z-0 pointer-events-none" />

                  <div className="absolute -right-6 -bottom-6 opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:-rotate-12 group-hover:scale-110">
                    <TrendingDown className="w-32 h-32 text-red-500" />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2 relative z-10">
                    <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,1)]" /> Business Impact
                  </h3>
                  <div className="relative z-10 mb-4">
                    <div className="text-4xl md:text-5xl font-black text-white mb-1 tracking-tight">
                      {activeProblem.stat}
                    </div>
                    <div className="text-xs font-bold uppercase tracking-widest text-red-400">
                      {activeProblem.statLabel}
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed relative z-10">
                    {activeProblem.impact}
                  </p>
                </motion.div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Floating CTA to Solution */}
      <motion.div 
        className="fixed bottom-8 right-8 z-50"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, type: 'spring' }}
      >
        <motion.button
          onClick={onTransform}
          className="relative group flex items-center gap-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold px-8 py-4 rounded-full shadow-2xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_20px_40px_rgba(255,255,255,0.2)] overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Animated background sweep */}
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-sf-blue via-cyan-500 to-sf-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
          
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex flex-col items-start">
              <span className="text-[10px] uppercase tracking-widest opacity-70 font-black">Next Step</span>
              <span className="text-sm md:text-base group-hover:text-white transition-colors">See the Salesforce Solution</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/20 dark:bg-slate-900/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 group-hover:text-white transition-all" />
            </div>
          </div>
        </motion.button>
      </motion.div>

    </motion.div>
  )
}
