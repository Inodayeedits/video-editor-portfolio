import { ArrowUpRight } from 'lucide-react'

import { experience, site } from '../../data/site'
import { Counter, Lines, Parallax, Reveal } from '../components/motion'

const stats = [
  { to: 5, suffix: '+', label: 'years editing' },
  { to: 2, suffix: 'M+', label: 'views on featured videos' },
  { to: 2, suffix: '', label: 'tools I live in' },
]

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent">About</p>
      <Lines immediate as="h1" className="mt-4 font-display text-balance text-[clamp(44px,7.5vw,112px)]" lines={['Video editor,', 'motion graphics,', 'story first']} />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src="/images/portrait.jpg" alt={site.name} className="aspect-[3/4] rounded-[32px] ring-1 ring-white/10" strength={6} position="0% 53%" />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>
              I'm Inodaye Mahere. I turn complex ideas into clear, engaging videos, mostly anime explainers, tech tier lists and gaming content for YouTube.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              I have 5+ years of editing experience. My main tools are Adobe Premiere Pro for the cut and Adobe After Effects for motion graphics, text animation and visual effects.
            </p>
            <p>
              I care about the hook, the pace and the last frame. If a joke or an idea does not land, it gets cut. If it lands, it gets room to breathe.
            </p>
            <p>
              I am currently taking on new projects. Send me a DM on X or an email at {site.email} and tell me about your next video.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[12px] uppercase tracking-[0.2em] text-accent">Experience</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((e) => (
                <li key={e.title} className="grid gap-1 py-5 sm:grid-cols-[160px_1fr]">
                  <span className="text-[14px] tabular-nums text-faint">{e.period}</span>
                  <span>
                    <span className="block text-[16px] font-medium">{e.title}</span>
                    <span className="block text-[14.5px] text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2} className="mt-16 grid grid-cols-3 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="border-t border-line pt-4">
                <Counter to={s.to} suffix={s.suffix} className="block font-display text-[52px] leading-none tabular-nums sm:text-[72px]" />
                <p className="mt-2 text-[14px] text-muted">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </article>
  )
}
