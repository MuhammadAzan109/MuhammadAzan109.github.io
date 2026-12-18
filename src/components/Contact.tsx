import { useState, type FormEvent } from 'react'
import { ArrowUp, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile } from '../data'
import { Section } from './ui'

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

// No backend is configured. On submit, the visitor's mail app opens with the message pre-filled.
// See README ("Contact form") to connect a real form service such as Formspree.
export function Contact() {
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const name = String(f.get('name')).trim(), email = String(f.get('email')).trim(), message = String(f.get('message')).trim()
    const err: Errors = {}
    if (name.length < 2) err.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.email = 'Enter a valid email address.'
    if (message.length < 10) err.message = 'Write at least 10 characters.'
    setErrors(err)
    if (Object.keys(err).length) return
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(message + '\n\nReply to: ' + email)}`
    setSent(true)
  }

  const field = 'mt-1 w-full rounded-lg border border-white/10 bg-ink-900 px-3 py-2.5 text-white placeholder:text-slate-500'
  const links = [
    { href: `mailto:${profile.email}`, Icon: Mail, text: profile.email },
    { href: profile.linkedin, Icon: Linkedin, text: 'LinkedIn' },
    { href: profile.github, Icon: Github, text: 'GitHub' },
  ]
  return (
    <Section id="contact" title="Contact" intro="Open to research, analytics and machine learning opportunities. Email is the quickest way to reach me.">
      <div className="grid gap-10 md:grid-cols-2">
        <ul className="space-y-4">
          {links.map(({ href, Icon, text }) => (
            <li key={text}><a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-3 text-slate-200 hover:text-accent"><Icon size={20} className="text-accent" /> {text}</a></li>
          ))}
          <li className="flex items-center gap-3 text-slate-200"><MapPin size={20} className="text-accent" /> {profile.location}</li>
        </ul>
        <form onSubmit={submit} noValidate className="space-y-4">
          {(['name', 'email', 'message'] as const).map((k) => (
            <div key={k}>
              <label htmlFor={k} className="text-sm text-mist">{k === 'name' ? 'Name' : k === 'email' ? 'Email' : 'Message'}</label>
              {k === 'message'
                ? <textarea id={k} name={k} rows={5} className={field} aria-invalid={!!errors[k]} aria-describedby={`${k}-e`} />
                : <input id={k} name={k} type={k === 'email' ? 'email' : 'text'} className={field} aria-invalid={!!errors[k]} aria-describedby={`${k}-e`} />}
              <p id={`${k}-e`} role="alert" className="mt-1 min-h-5 text-sm text-red-400">{errors[k]}</p>
            </div>
          ))}
          <button type="submit" className="rounded-lg bg-accent px-5 py-3 font-semibold text-ink-950 hover:brightness-110">Open in email app</button>
          {sent && <p className="text-sm text-mist">Your email app should open with the message ready to send. Nothing is sent until you send it there.</p>}
        </form>
      </div>
    </Section>
  )
}

export function Footer() {
  const icon = 'rounded-lg border border-white/10 p-2.5 text-mist hover:border-accent hover:text-accent'
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-white">{profile.name}</p>
          <p className="text-sm text-mist">{profile.tagline}</p>
          <p className="mt-1 text-xs text-slate-500">© {new Date().getFullYear()} {profile.name}</p>
        </div>
        <div className="flex gap-2">
          <a className={icon} href={profile.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><Github size={18} /></a>
          <a className={icon} href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a>
          <a className={icon} href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
          <a className={icon} href="#home" aria-label="Back to top"><ArrowUp size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
