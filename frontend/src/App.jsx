import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Animals from './pages/Animals'
import Species from './pages/Species'
import Habitats from './pages/Habitats'
import Staff from './pages/Staff'
import Visitors from './pages/Visitors'
import MedicalRecords from './pages/MedicalRecords'
import Dashboard from './pages/Dashboard'

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -10 },
}

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.35,
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/animals" element={<Animals />} />
          <Route path="/species" element={<Species />} />
          <Route path="/habitats" element={<Habitats />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/visitors" element={<Visitors />} />
          <Route path="/medical-records" element={<MedicalRecords />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen relative overflow-x-hidden">
        {/* Soft floating background spots for premium glassmorphism effect */}
        <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#A5D6A7]/20 blur-[130px] pointer-events-none z-[-1]" />
        <div className="fixed bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#D7CCC8]/25 blur-[140px] pointer-events-none z-[-1]" />
        <div className="fixed top-[40%] right-[10%] w-[40%] h-[40%] rounded-full bg-[#B2EBF2]/20 blur-[120px] pointer-events-none z-[-1]" />
        
        <Navbar />
        <div className="pt-16 pb-12">
          <AnimatedRoutes />
        </div>
      </div>
    </Router>
  )
}
