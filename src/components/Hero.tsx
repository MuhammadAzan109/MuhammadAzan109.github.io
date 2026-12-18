import { motion, useReducedMotion } from 'framer-motion'
import { Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data'
import { asset } from './ui'

// Nodes are the tools actually used in the projects; edges show how they connect in a typical workflow.
const nodes = [
  { l: 'Python', x: 260, y: 250, r: 34, c: '#38d6ff' },
  { l: 'SQL', x: 110, y: 130, r: 26, c: '#8b7bff' },
  { l: 'Pandas', x: 400, y: 110, r: 24, c: '#38d6ff' },
  { l: 'Power BI', x: 430, y: 300, r: 28, c: '#8b7bff' },
  { l: 'Tableau', x: 330, y: 430, r: 24, c: '#38d6ff' },
  { l: 'scikit-learn', x: 120, y: 350, r: 28, c: '#8b7bff' },
  { l: 'TensorFlow', x: 215, y: 70, r: 24, c: '#38d6ff' },
]
const edges: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 3], [2, 6], [5, 4]]

function Network() {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 520 500" role="img" aria-label="Network of analytics tools: Python, SQL, Pandas, Power BI, Tableau, scikit-learn and TensorFlow" className="w-full max-w-lg">
      <defs>
        <radialGradient id="g" r="50%"><stop offset="0" stopColor="#38d6ff" stopOpacity=".35" /><stop offset="1" stopColor="#38d6ff" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="260" cy="250" r="190" fill="url(#g)" />
      {edges.map(([a, b], i) => (
        <motion.line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="#38d6ff" strokeOpacity=".35" strokeDasharray="4 6"
          animate={reduce ? undefined : { strokeDashoffset: [0, -40] }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }} />
      ))}
      {nodes.map((n, i) => (
        <motion.g key={n.l} animate={reduce ? undefined : { y: [0, i % 2 ? -8 : 8, 0] }} transition={{ duration: 5 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}>
          <circle cx={n.x} cy={n.y} r={n.r + 6} fill={n.c} fillOpacity=".08" />
          <circle cx={n.x} cy={n.y} r={n.r} fill="#0b0f16" stroke={n.c} strokeWidth="1.5" />
          <text x={n.x} y={n.y + n.r + 18} textAnchor="middle" fontSize="12" fill="#9aa6b8">{n.l}</text>
        </motion.g>
      ))}
    </svg>
  )
}

const social = [
  { href: profile.github, label: 'GitHub', Icon: Github },
  { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
  { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
]

export default function Hero() {
  const words = 'Data, analysed and made useful.'.split(' ')
  return (
    <section id="home" className="bg-field">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="text-sm text-accent">Muhammad Azan · Peshawar, Pakistan</p>
          <h1 className="mt-4 text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
            {words.map((w, i) => (
              <motion.span key={i} className="mr-3 inline-block" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}>{w}</motion.span>
            ))}
          </h1>
          <p className="mt-5 text-lg text-slate-300">{profile.headline}</p>
          <p className="mt-4 max-w-xl text-mist">
            Data science graduate and research analyst. I clean, model and present data with Python, SQL, Power BI and Tableau, and I am building toward machine learning in healthcare.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-lg bg-accent px-5 py-3 font-semibold text-ink-950 transition hover:brightness-110">Explore my work</a>
            <a href={asset(profile.cv)} download className="flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 font-semibold text-white transition hover:border-accent hover:text-accent"><Download size={18} /> Download CV</a>
          </div>
          <div className="mt-8 flex gap-3">
            {social.map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label} target={label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer"
                className="rounded-lg border border-white/10 p-3 text-mist transition hover:border-accent hover:text-accent"><Icon size={20} /></a>
            ))}
          </div>
        </div>
        <motion.div className="flex flex-col items-center justify-center gap-5" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-accent/40 to-accent-violet/40 blur-xl" />
            <img
              src={asset('profile-azan.webp')}
              alt="Portrait of Muhammad Azan"
              className="relative h-52 w-52 rounded-full border-4 border-white/10 object-cover object-top shadow-2xl sm:h-60 sm:w-60"
            />
          </div>
          <div className="w-full">
            <Network />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
