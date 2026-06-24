import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const navItems = [
  { id: 'home', label: 'Home', emoji: '🏠' },
  { id: 'animals', label: 'Our cute family', emoji: '🐾' },
  { id: 'lovestory', label: 'Our Story', emoji: '🌙' },
  { id: 'apexthrot', label: 'Apexthrot', emoji: '🎉' },
]

export default function Navigation({ currentPage, setCurrentPage }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (page) => {
    setCurrentPage(page)
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 80, delay: 0.3 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: 'rgba(255, 248, 240, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 24px',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => handleNav('home')}
            style={{
              fontFamily: 'var(--font-script)',
              fontSize: '28px',
              color: 'var(--primary)',
              cursor: 'pointer',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            💗 For You
          </motion.div>

          <div
            style={{
              display: 'flex',
              gap: '4px',
              alignItems: 'center',
            }}
            className="nav-desktop"
          >
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNav(item.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: currentPage === item.id ? 'white' : 'var(--text)',
                  background: currentPage === item.id ? 'var(--primary)' : 'transparent',
                  transition: 'background 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
              </motion.button>
            ))}
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'none',
              fontSize: '24px',
              padding: '8px',
            }}
            className="nav-mobile-btn"
          >
            {menuOpen ? '✕' : '☰'}
          </motion.button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              style={{
                overflow: 'hidden',
                background: 'rgba(255, 248, 240, 0.95)',
                backdropFilter: 'blur(20px)',
              }}
              className="nav-mobile-menu"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '14px 24px',
                    fontSize: '16px',
                    color: currentPage === item.id ? 'var(--primary)' : 'var(--text)',
                    fontWeight: currentPage === item.id ? 600 : 400,
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <span>{item.emoji}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </>
  )
}
