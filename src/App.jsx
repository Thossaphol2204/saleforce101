import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import HomeView from './components/HomeView'
import PreProblemView from './components/PreProblemView'
import ProblemView from './components/ProblemView'
import ConnectorView from './components/ConnectorView'
import SolutionView from './components/SolutionView'
import ExampleView from './components/ExampleView'
import FeatureModal from './components/FeatureModal'
import AnimatedBackground from './components/AnimatedBackground'
import FloatingMascot from './components/FloatingMascot'
import Navbar from './components/Navbar'

function App() {
  // states: 'home' -> 'pre-problem' -> 'problem' -> 'connector' -> 'solution' -> 'example'
  const [state, setState] = useState('home') 
  const [activeFeature, setActiveFeature] = useState(null) // null | feature id
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light')

  return (
    <div className="w-full h-full relative overflow-hidden bg-white dark:bg-[#0b1120] transition-colors duration-300">
      <Navbar 
        currentState={state} 
        onNavigate={setState} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />
      <AnimatedBackground />
      <FloatingMascot />
      <AnimatePresence mode="wait">
        {state === 'home' && (
          <HomeView
            key="home"
            onStart={() => setState('pre-problem')}
          />
        )}

        {state === 'pre-problem' && (
          <PreProblemView
            key="pre-problem"
            onNext={() => setState('problem')}
            onBack={() => setState('home')}
          />
        )}

        {state === 'problem' && (
          <ProblemView
            key="problem"
            onTransform={() => setState('connector')}
            onBack={() => setState('pre-problem')}
          />
        )}
        
        {state === 'connector' && (
          <ConnectorView
            key="connector"
            onExpand={() => setState('solution')}
            onBack={() => setState('problem')}
          />
        )}

        {state === 'solution' && (
          <SolutionView
            key="solution"
            onBack={() => setState('connector')}
            onNodeClick={(featureId) => setActiveFeature(featureId)}
            onViewExample={() => setState('example')}
          />
        )}

        {state === 'example' && (
          <ExampleView
            key="example"
            onBack={() => setState('solution')}
          />
        )}
      </AnimatePresence>

      {/* STATE 4: Feature Modal Overlay (on top of STATE 3) */}
      <AnimatePresence>
        {activeFeature && (
          <FeatureModal
            key="modal"
            featureId={activeFeature}
            onClose={() => setActiveFeature(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
