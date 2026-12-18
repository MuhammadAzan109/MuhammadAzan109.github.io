import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { nav, profile } from '../data'
import { asset } from './ui'

export default function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach((n) => { const el = document.getElementById(n.toLowerCase()); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-ink-950/75 backdrop-blur-lg">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="font-display text-lg font-bold text-white">Muhammad Azan</a>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => {
            const id = n.toLowerCase()
            return (
              <li key={n} className="relative">
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}
                  className={`block px-3 py-2 text-sm transition-colors ${active === id ? 'text-white' : 'text-mist hover:text-white'}`}>{n}</a>
                {active === id && <motion.span layoutId="nav-dot" className="absolute inset-x-3 -bottom-px h-0.5 rounded bg-accent" />}
              </li>
            )
          })}
        </ul>
        <div className="flex items-center gap-2">
          <a href={asset(profile.cv)} download className="hidden items-center gap-2 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-ink-950 transition hover:brightness-110 sm:flex">
            <Download size={16} /> Download CV
          </a>
          <button className="rounded-lg p-2 text-white lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="border-t border-white/5 bg-ink-900 px-5 pb-4 lg:hidden">
          {nav.map((n) => (
            <li key={n}><a onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`} className="block py-3 text-slate-200">{n}</a></li>
          ))}
          <li><a href={asset(profile.cv)} download className="mt-2 flex items-center gap-2 py-3 font-semibold text-accent"><Download size={16} /> Download CV</a></li>
        </motion.ul>
      )}
    </header>
  )
}
