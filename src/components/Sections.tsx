import { motion } from 'framer-motion'
import { Award, ExternalLink, Github, GraduationCap } from 'lucide-react'
import { about, certs, education, experience, projects, research, skills, type Project } from '../data'
import { Section, Tag } from './ui'

export const About = () => (
  <Section id="about" title="About">
    <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-slate-300">
      {about.map((p) => <p key={p}>{p}</p>)}
    </div>
  </Section>
)

export const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="relative ml-3 border-l border-white/10">
      {experience.map((e) => (
        <motion.li key={e.title + e.period} className="mb-10 ml-8" initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-ink-950" />
          <div className="glass rounded-xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-bold text-white">{e.title} <span className="font-normal text-mist">at {e.org}</span></h3>
              <span className="text-sm text-accent">{e.period}</span>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            {e.tools.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{e.tools.map((t) => <Tag key={t}>{t}</Tag>)}</div>}
          </div>
        </motion.li>
      ))}
    </ol>
  </Section>
)

// Decorative thumbnails (not real data), one per project type.
function Art({ kind }: { kind: Project['kind'] }) {
  const s = { stroke: '#38d6ff', fill: 'none', strokeWidth: 2, strokeLinecap: 'round' as const }
  return (
    <svg viewBox="0 0 200 80" aria-hidden className="h-20 w-full rounded-lg bg-ink-900">
      {kind === 'bars' && [20, 45, 30, 62, 40, 55, 25].map((h, i) => <rect key={i} x={14 + i * 26} y={72 - h} width="16" height={h} rx="3" fill={i % 2 ? '#8b7bff' : '#38d6ff'} opacity=".75" />)}
      {kind === 'scatter' && [[20,60],[40,52],[55,48],[75,40],[90,44],[110,30],[130,28],[150,20],[170,14]].map(([x, y], i) => <circle key={i} cx={x + 10} cy={y} r="4" fill="#38d6ff" opacity=".8" />)}
      {kind === 'line' && <polyline {...s} points="10,60 40,50 70,55 100,32 130,38 160,18 190,22" />}
      {kind === 'net' && <g {...s} strokeWidth="1.5"><path d="M30 40 70 20 110 50 150 25 175 55M70 20 70 60 110 50" /><g fill="#07090d">{[[30,40],[70,20],[110,50],[150,25],[175,55],[70,60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" />)}</g></g>}
      {kind === 'table' && <g stroke="#38d6ff" strokeOpacity=".5">{[16, 32, 48, 64].map((y) => <line key={y} x1="14" x2="186" y1={y} y2={y} />)}<line x1="70" x2="70" y1="8" y2="72" /><line x1="130" x2="130" y1="8" y2="72" /></g>}
    </svg>
  )
}

export const Projects = () => (
  <Section id="projects" title="Projects" intro="Selected analytics and machine learning work. Repository links go to the full code and notebooks on GitHub.">
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((p) => (
        <motion.article key={p.title} whileHover={{ y: -4 }} className="glass flex flex-col rounded-xl p-5 transition-colors hover:border-accent/50">
          <Art kind={p.kind} />
          <h3 className="mt-4 text-lg font-bold text-white">{p.title}</h3>
          <p className="mt-2 text-sm text-mist">{p.blurb}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-300">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          <div className="mt-auto flex gap-4 pt-5 text-sm">
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent hover:underline"><Github size={16} /> Repository</a>}
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-accent hover:underline"><ExternalLink size={16} /> Live demo</a>}
          </div>
        </motion.article>
      ))}
    </div>
  </Section>
)

export const Skills = () => (
  <Section id="skills" title="Skills">
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((g) => (
        <div key={g.group} className="glass rounded-xl p-5">
          <h3 className="font-bold text-white">{g.group}</h3>
          <div className="mt-3 flex flex-wrap gap-2">{g.items.map((i) => <Tag key={i}>{i}</Tag>)}</div>
        </div>
      ))}
    </div>
  </Section>
)

export const Research = () => (
  <Section id="research" title="Research interests" intro="Areas I have worked in through coursework, projects and my role at Creatics.">
    <div className="grid gap-6 md:grid-cols-2">
      {research.map((r) => (
        <div key={r.title} className="rounded-xl border-l-2 border-accent-violet bg-white/[0.03] p-5">
          <h3 className="font-bold text-white">{r.title}</h3>
          <p className="mt-2 text-slate-300">{r.text}</p>
        </div>
      ))}
    </div>
  </Section>
)

export const Education = () => (
  <Section id="education" title="Education">
    <div className="glass flex gap-4 rounded-xl p-6">
      <GraduationCap className="mt-1 shrink-0 text-accent" />
      <div>
        <h3 className="text-xl font-bold text-white">{education.degree}</h3>
        <p className="text-slate-300">{education.school}</p>
        <p className="mt-1 text-sm text-mist">{education.period} · {education.note}</p>
      </div>
    </div>
  </Section>
)

export const Certifications = () => (
  <Section id="certifications" title="Certifications">
    <div className="grid gap-6 sm:grid-cols-3">
      {certs.map((c) => (
        <div key={c.name} className="glass rounded-xl p-5">
          <Award className="text-accent-violet" />
          <h3 className="mt-3 font-bold text-white">{c.name}</h3>
          <p className="text-sm text-mist">{c.by}</p>
        </div>
      ))}
    </div>
  </Section>
)
