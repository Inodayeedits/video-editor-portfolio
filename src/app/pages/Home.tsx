import { ArrowUpRight, Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'

import { projectGroups, projects, services, site, testimonials } from '../../data/site'
import { Lines, Magnetic, Parallax, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'
import { gsap, useGSAP } from '../lib/gsap'
import { cx } from '../lib/cx'

const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export function Home() {
  const heroRef = useRef<HTMLElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(heroRef)
      const tl = gsap.timeline({ defaults: { duration: 0.9, ease: 'power3.out' }, delay: 0.2 })
      tl.from(q('[data-hero-field]'), { autoAlpha: 0, duration: 1.4, ease: 'sine.out' }, 0)
        .from(q('[data-hero-word]'), { yPercent: 112, duration: 1.1, ease: 'power4.out', stagger: 0.12 }, 0.1)
        .from(q('[data-hero-item]'), { autoAlpha: 0, y: 18, stagger: 0.1 }, 0.65)
    })
    return () => mm.revert()
  }, { scope: heroRef })

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <HeroField />
        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-5 pb-8 pt-28 sm:px-8 sm:pb-10 sm:pt-32">
          <div data-hero-item className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-faint sm:text-[12px]">
            <span className="inline-flex items-center gap-2.5">
              <span className="round size-1.5 rounded-full bg-accent" />
              Portfolio / 2026
            </span>
            <span className="hidden sm:inline">Premiere Pro · After Effects</span>
          </div>

          <div className="mt-14">
            <h1 className="font-display text-[clamp(64px,13.5vw,210px)]">
              {site.name.split(' ').map((word, i) => (
                <span key={word} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                  <span data-hero-word className={cx('block', i === 1 && 'bg-gradient-to-r from-accent via-[#b09bff] to-[#ff8a63] bg-clip-text text-transparent')}>
                    {word}
                  </span>
                </span>
              ))}
            </h1>
            <div className="mt-8 flex flex-col gap-8 border-t border-line pt-6 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-lg">
                <p data-hero-item className="text-[12px] uppercase tracking-[0.16em] text-accent">
                  {site.role} · 5+ years
                </p>
                <p data-hero-item className="mt-3 max-w-md text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]">
                  {site.intro}
                </p>
              </div>
              <div data-hero-item>
                <Magnetic>
                  <a
                    href={site.dm}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-14 items-center gap-2 rounded-full bg-fg px-7 text-[15px] font-medium text-bg transition-colors hover:bg-white"
                  >
                    Work with me
                    <ArrowUpRight className="size-4" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <Marquee />

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="flex flex-col gap-6 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Portfolio — {projects.length} projects</p>
            <Lines as="h2" className="mt-3 font-display text-[clamp(48px,7vw,96px)]" lines={['Selected work']} />
          </div>
          <Reveal className="max-w-xs text-[15px] leading-relaxed text-muted lg:text-right">Anime explainers, tech tier lists and gaming edits · 2M+ views</Reveal>
        </div>
        {projectGroups.map((group, i) => (
          <CategoryGroup key={group.category} group={group} index={i} />
        ))}
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-20">
          <Reveal className="relative">
            <Parallax
              src="/images/portrait.jpg"
              alt={site.name}
              className="aspect-[3/4] w-full max-w-[520px] rounded-[32px] ring-1 ring-white/10"
              strength={6}
              position="0% 53%"
            />
            <p className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-bg/70 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-fg backdrop-blur-md">
              5+ years · Premiere Pro · After Effects
            </p>
          </Reveal>
          <div className="flex flex-col justify-center">
            <Reveal>
              <p className="text-[12px] uppercase tracking-[0.2em] text-accent">About</p>
            </Reveal>
            <Lines
              as="h2"
              className="mt-4 font-display text-balance text-[40px] sm:text-[56px] lg:text-[64px]"
              lines={['I turn complex', 'ideas into', 'clear videos']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">
              <p>
                I'm Inodaye Mahere, a professional video editor with 5+ years of experience. I work mostly on anime explainers, tech tier lists and gaming content, where the edit decides whether a viewer stays or scrolls away.
              </p>
              <p className="mt-4">I cut in Adobe Premiere Pro and build motion graphics in Adobe After Effects. From the first hook to the last frame, every second earns its place.</p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium">
                More about me
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Services</p>
            </Reveal>
            <Lines as="h2" className="mt-3 font-display text-[40px] sm:text-[56px]" lines={['What I do']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              Video editing, motion graphics and short-form content. Done properly.
            </Reveal>
          </div>
          <Services />
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <Testimonials />
      </section>
    </>
  )
}

// Slow colour fields behind the hero: the accent, a coral and a warm violet,
// blurred and drifting, fading into the page before the intro line. A faint
// timeline grid and film grain keep it from reading as a flat gradient.
function HeroField() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const root = ref.current
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const blobs = gsap.utils.toArray<HTMLElement>('[data-blob]', root)
      const moves = [
        { xPercent: -10, yPercent: 12, scale: 1.12, duration: 22 },
        { xPercent: 14, yPercent: -8, scale: 0.95, duration: 26 },
        { xPercent: -8, yPercent: -10, scale: 1.15, duration: 30 },
        { xPercent: 10, yPercent: 8, scale: 1.08, duration: 24 },
      ]
      blobs.forEach((blob, i) => {
        gsap.to(blob, { ...moves[i % moves.length], ease: 'sine.inOut', repeat: -1, yoyo: true })
      })
    })
    return () => mm.revert()
  }, { scope: ref })
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_55%,transparent_96%)]">
      <div data-hero-field className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.25] [background-image:linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_72%)]" />
        <div data-blob className="round absolute -top-[25%] right-[-12%] h-[95%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(82_98_255/0.55),transparent)] blur-3xl" />
        <div data-blob className="round absolute -top-[10%] left-[-12%] h-[80%] w-[62%] rounded-full bg-[radial-gradient(closest-side,rgb(255_106_61/0.32),transparent)] blur-3xl" />
        <div data-blob className="round absolute top-[22%] left-[32%] h-[70%] w-[56%] rounded-full bg-[radial-gradient(closest-side,rgb(150_100_255/0.4),transparent)] blur-3xl" />
        <div data-blob className="round absolute top-[45%] right-[12%] h-[50%] w-[40%] rounded-full bg-[radial-gradient(closest-side,rgb(255_190_120/0.22),transparent)] blur-3xl" />
      </div>
      <div className="grain absolute inset-0" />
    </div>
  )
}

function Marquee() {
  const listRef = useRef<HTMLUListElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.to(listRef.current, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 })
    })
    return () => mm.revert()
  }, { scope: listRef })
  return (
    <div className="overflow-hidden border-y border-line bg-surface/70 py-5" aria-hidden>
      <ul ref={listRef} className="font-display flex w-max items-center gap-10 whitespace-nowrap text-[28px] text-fg/80 sm:text-[36px]" style={{ willChange: 'transform' }}>
        {[...site.marquee, ...site.marquee].map((item, i) => (
          <li key={i} className="flex items-center gap-10">
            {item}
            <span className="round size-2 rounded-full bg-accent" />
          </li>
        ))}
      </ul>
    </div>
  )
}

function CategoryGroup({ group, index }: { group: (typeof projectGroups)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const root = ref.current
      if (!root) return
      const q = gsap.utils.selector(root)
      const cards = q('[data-card]')
      if (!cards.length) return
      gsap.from(cards, {
        autoAlpha: 0,
        y: 36,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: q('[data-grid]')[0], start: 'top 85%', once: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })
  return (
    <div ref={ref} className="mt-14 first-of-type:mt-12 sm:mt-16">
      <div className="grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-10">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal className="border-t border-line pt-4 lg:border-t-0 lg:border-l lg:border-line lg:pl-5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] tabular-nums tracking-[0.16em] text-accent">0{index + 1}</span>
              <span className="text-[13px] tabular-nums text-faint lg:hidden">
                {group.items.length} {group.items.length === 1 ? 'project' : 'projects'}
              </span>
            </div>
            <h3 className="font-display mt-2 text-[26px] sm:text-[32px] lg:text-[36px]">{group.category}</h3>
            <span className="mt-3 hidden text-[13px] tabular-nums text-faint lg:block">
              {group.items.length} {group.items.length === 1 ? 'project' : 'projects'}
            </span>
          </Reveal>
        </div>
        <div data-grid className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
          {group.items.map((p) => (
            <WorkCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </div>
  )
}

function Services() {
  const [open, setOpen] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)
  const first = useRef(true)
  useGSAP(() => {
    const root = listRef.current
    if (!root) return
    const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', root)
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      panels.forEach((panel, i) => {
        const inner = panel.firstElementChild as HTMLElement | null
        const isOpen = i === open
        if (first.current) {
          gsap.set(panel, { height: isOpen ? 'auto' : 0 })
          if (inner) gsap.set(inner, { autoAlpha: isOpen ? 1 : 0 })
          return
        }
        if (isOpen) {
          gsap.to(panel, { height: 'auto', duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
          if (inner) gsap.fromTo(inner, { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.45, delay: 0.05, ease: 'power2.out', overwrite: 'auto' })
        } else {
          gsap.to(panel, { height: 0, duration: 0.4, ease: 'power3.inOut', overwrite: 'auto' })
          if (inner) gsap.to(inner, { autoAlpha: 0, duration: 0.2, overwrite: 'auto' })
        }
      })
    })
    mm.add('(prefers-reduced-motion: reduce)', () => {
      panels.forEach((panel, i) => {
        const inner = panel.firstElementChild as HTMLElement | null
        gsap.set(panel, { height: i === open ? 'auto' : 0 })
        if (inner) gsap.set(inner, { autoAlpha: i === open ? 1 : 0 })
      })
    })
    first.current = false
    return () => {
      first.current = true
      mm.revert()
    }
  }, { dependencies: [open], scope: listRef })

  return (
    <ul ref={listRef} className="border-t border-line">
      {services.map((s, i) => {
        const isOpen = open === i
        return (
          <li key={s.title} className="border-b border-line">
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex w-full items-center gap-5 py-7 text-left sm:gap-6">
              <span className={cx('w-10 shrink-0 text-[14px] tabular-nums transition-colors', isOpen ? 'text-accent' : 'text-faint')}>0{i + 1}</span>
              <span className={cx('font-display flex-1 text-[30px] transition-colors sm:text-[44px]', isOpen ? 'text-fg' : 'text-fg/55 group-hover:text-fg')}>{s.title}</span>
              <span className={cx('grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300', isOpen ? 'border-fg bg-fg text-bg' : 'border-line-strong')}>
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <div data-panel className="overflow-hidden">
              <p className="max-w-xl pb-8 pl-15 text-pretty text-[16px] leading-relaxed text-muted sm:pl-16">{s.body}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Testimonials() {
  const [index, setIndex] = useState(0)
  const multiple = testimonials.length > 1
  const t = testimonials[index]
  const quoteRef = useRef<HTMLQuoteElement>(null)
  const first = useRef(true)
  useGSAP(() => {
    if (first.current) {
      first.current = false
      return
    }
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.fromTo(quoteRef.current, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' })
    })
    return () => mm.revert()
  }, { dependencies: [index], scope: quoteRef })

  return (
    <Reveal>
      <div className="rounded-[36px] bg-fg px-6 py-14 text-bg sm:px-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <blockquote ref={quoteRef}>
            <p className="font-display text-balance text-[30px] leading-[1.1] sm:text-[44px]">“{t.quote}”</p>
            <footer className="mt-8 text-[15px] text-bg/60">
              <span className="text-bg">{t.name}</span>, {t.role}
            </footer>
          </blockquote>
          {multiple && (
            <div className="mt-10 flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cx('h-1.5 rounded-[3px] transition-all duration-500', i === index ? 'w-10 bg-bg' : 'w-4 bg-bg/30 hover:bg-bg/50')}
                />
              ))}
              <Magnetic className="ml-auto">
                <button type="button" onClick={() => setIndex((index + 1) % testimonials.length)} className="grid size-12 place-items-center rounded-[14px] border border-bg/20 transition-colors hover:bg-bg hover:text-fg" aria-label="Next">
                  <ArrowUpRight className="size-4 rotate-45" />
                </button>
              </Magnetic>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  )
}
