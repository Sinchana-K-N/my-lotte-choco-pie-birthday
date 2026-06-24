import { motion } from 'framer-motion'
import { GermanShepherd, ShihTzu, Fish, Bird, Cat, Bunny } from '../components/AnimatedAnimals'
import FloatingHearts from '../components/FloatingHearts'

export default function AnimalsPage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      <FloatingHearts count={10} />

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '100px 24px 60px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
          className="script-text"
          style={{
            fontSize: 'clamp(36px, 6vw, 56px)',
            color: 'var(--primary)',
            marginBottom: '12px',
          }}
        >
          Your Little Family
        </motion.h1>
        <p style={{ fontSize: '17px', color: 'var(--text)', maxWidth: '600px', margin: '0 auto' }}>
          They all have something to say to you. Tap on each one to hear their voice — your pets want to tell you how much they love you for taking such good care of them. 🐾
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
          padding: '0 8px',
        }}
      >
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <GermanShepherd />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <ShihTzu />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Fish />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Bird />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Cat />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Bunny />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{
          textAlign: 'center',
          marginTop: '48px',
          padding: '24px',
          background: 'rgba(255,255,255,0.6)',
          borderRadius: '20px',
          maxWidth: '600px',
          margin: '48px auto 0',
        }}
      >
      </motion.div>
      </motion.section>
    </div>
  )
}
