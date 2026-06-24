import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import AnimalsPage from './pages/AnimalsPage'
import LoveStoryPage from './pages/LoveStoryPage'
import ApexthrotPage from './pages/ApexthrotPage'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  useEffect(() => {
    window.speechSynthesis?.getVoices()
    if (window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices()
      }
    }
    return () => {
      window.speechSynthesis?.cancel()
    }
  }, [])

  const pages = {
    home: HomePage,
    animals: AnimalsPage,
    lovestory: LoveStoryPage,
    apexthrot: ApexthrotPage,
  }

  const PageComponent = pages[currentPage]

  return (
    <>
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <PageComponent setCurrentPage={setCurrentPage} />
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default App
