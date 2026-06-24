import { motion, AnimatePresence } from 'framer-motion'

export default function ThoughtModal({ isOpen, onClose, title, emoji, messages, accentColor = 'var(--primary)' }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(42, 26, 42, 0.6)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.7, opacity: 0, y: 50 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(135deg, #fff8f0 0%, #fff0f3 100%)',
              borderRadius: '28px',
              padding: '40px',
              maxWidth: '520px',
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              boxShadow: `0 20px 60px ${accentColor}40, 0 0 0 2px ${accentColor}30`,
              position: 'relative',
            }}
          >
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'white',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-sm)',
                color: 'var(--text)',
              }}
            >
              ✕
            </motion.button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              style={{
                fontSize: '56px',
                textAlign: 'center',
                marginBottom: '16px',
              }}
            >
              {emoji}
            </motion.div>

            <h2
              style={{
                fontSize: '28px',
                textAlign: 'center',
                marginBottom: '24px',
                fontFamily: 'var(--font-script)',
                color: accentColor,
              }}
            >
              {title}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  style={{
                    background: 'white',
                    padding: '16px 20px',
                    borderRadius: '16px',
                    fontSize: '15px',
                    lineHeight: 1.7,
                    color: 'var(--text)',
                    boxShadow: 'var(--shadow-sm)',
                    borderLeft: `3px solid ${accentColor}`,
                  }}
                >
                  {msg}
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              style={{
                width: '100%',
                marginTop: '28px',
                padding: '14px',
                borderRadius: '16px',
                background: accentColor,
                color: 'white',
                fontSize: '16px',
                fontWeight: 600,
                boxShadow: `0 8px 20px ${accentColor}40`,
              }}
            >
              Close 💗
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
