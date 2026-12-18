import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export const asset = (f: string) => `${import.meta.env.BASE_URL}${f}`

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-mist">{intro}</p>}
      </motion.div>
      <div className="mt-10">{children}</div>
    </section>
  )
}

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-slate-300">{children}</span>
)
