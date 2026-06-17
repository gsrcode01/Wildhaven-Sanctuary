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
      <div className="min-h-screen">
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  )
}
