import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Certifications, Education, Experience, Projects, Research, Skills } from './components/Sections'
import { Contact, Footer } from './components/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 700); return () => clearTimeout(t) }, [])
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && (
          <motion.div key="loader" exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="fixed inset-0 z-50 grid place-items-center bg-ink-950">
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }} className="h-0.5 w-40 origin-left bg-accent" />
          </motion.div>
        )}
      </AnimatePresence>
      <Nav />
      <main>
        <Hero /><About /><Experience /><Projects /><Skills /><Research /><Education /><Certifications /><Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
