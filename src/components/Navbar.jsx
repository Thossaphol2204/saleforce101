import { motion } from 'framer-motion'
import { Sun, Moon, LayoutDashboard } from 'lucide-react'

const navItems = [
  { id: 'home', label: 'Intro' },
  { id: 'pre-problem', label: 'Before' },
  { id: 'problem', label: 'Problems' },
  { id: 'connector', label: 'Fix Path' },
  { id: 'solution', label: 'Solutions' },
]

export default function Navbar({ currentState, onNavigate, theme, toggleTheme }) {
  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 h-16 z-[100] flex items-center justify-between px-6 md:px-12 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-gray-200/50 dark:border-slate-800/50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
    >
      {/* Logo */}
      <div 
        className="flex items-center gap-2 font-bold text-lg text-sf-navy dark:text-white cursor-pointer" 
        onClick={() => onNavigate('home')}
      >
        <LayoutDashboard className="w-5 h-5 text-sf-blue" />
        <span className="hidden md:inline">Salesforce 101</span>
      </div>

      {/* Nav Items */}
      <div className="flex items-center gap-1 bg-gray-100/50 dark:bg-slate-800/50 p-1 rounded-full border border-gray-200/50 dark:border-slate-700/50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`relative px-3 md:px-5 py-1.5 rounded-full text-xs md:text-sm font-medium transition-colors ${
              currentState === item.id 
                ? 'text-white' 
                : 'text-gray-600 dark:text-gray-300 hover:text-sf-blue dark:hover:text-cyan-400'
            }`}
          >
            {currentState === item.id && (
              <motion.div 
                layoutId="nav-pill"
                className="absolute inset-0 bg-gradient-to-r from-sf-blue to-cyan-500 rounded-full -z-10 shadow-sm"
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              />
            )}
            {item.label}
          </button>
        ))}
      </div>

      {/* Theme Toggle */}
      <button 
        onClick={toggleTheme}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors shadow-sm"
      >
        {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
      </button>
    </motion.nav>
  )
}
