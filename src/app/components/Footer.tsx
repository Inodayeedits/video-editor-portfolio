import { ArrowUpRight, Mail } from 'lucide-react'
import { useState } from 'react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'

export function Footer() {
  return (
    <footer id="contact" className="mt-32 scroll-mt-20 border-t border-line sm:mt-44">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Lines as="h2" className="font-display text-[clamp(48px,8vw,120px)]" lines={['Ready to', <>elevate your <span className="text-accent">content</span>?</>]} />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <Magnetic>
                <a href={site.dm} target="_blank" rel="noreferrer" className="inline-flex h-14 items-center gap-2 rounded-full bg-fg px-7 text-[16px] font-medium text-bg transition-colors hover:bg-white">
                  Work with me on X
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <a href={`mailto:${site.email}`} className="inline-flex h-14 items-center gap-2 rounded-full border border-line-strong px-7 text-[16px] font-medium text-fg transition-colors hover:border-fg hover:bg-surface-2">
                <Mail className="size-4" />
                Email me
              </a>
            </Reveal>
            <Reveal delay={0.25} className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
              <a href={`mailto:${site.email}`} className="link-draw text-muted hover:text-fg">
                {site.email}
              </a>
              <span className="text-faint">or</span>
              <a href={site.dm} target="_blank" rel="noreferrer" className="link-draw text-muted hover:text-fg">
                DM @inodaye_edits
              </a>
              <p className="text-muted">
                {site.available ? 'Currently taking on new projects' : 'Fully booked at the moment'}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="rounded-[28px] border border-line bg-surface p-8 sm:p-9">
              <p className="font-display text-[36px]">Let's talk.</p>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">Tell me about your next video. I reply by email.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-8 border-t border-line pt-8 text-[14px] sm:grid-cols-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-draw text-muted transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-faint sm:text-center">{site.role}</p>
          <p className="text-faint sm:text-right">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}

function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = `Video project from ${name.trim()}`
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const field = 'mt-2 w-full rounded-[12px] border border-line-strong bg-bg px-4 py-3 text-[15px] text-fg placeholder:text-faint transition-colors focus:border-accent focus:outline-none'

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-[13.5px] text-muted">
          Name
          <input type="text" name="name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="block text-[13.5px] text-muted">
          Email
          <input type="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" className={field} />
        </label>
      </div>
      <label className="block text-[13.5px] text-muted">
        Message
        <textarea name="message" required rows={4} maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What video do you need, and when?" className={`${field} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="submit" className="inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-[15px] font-medium text-bg transition-colors hover:bg-white">
          <Mail className="size-4" />
          Send message
        </button>
        <p className="text-[13px] text-muted">This opens your email app with the message ready to send.</p>
      </div>
    </form>
  )
}
