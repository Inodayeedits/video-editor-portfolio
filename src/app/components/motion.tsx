import { useRef, type ReactNode } from 'react'

import { cx } from '../lib/cx'
import { gsap, useGSAP } from '../lib/gsap'

const MOTION_OK = '(prefers-reduced-motion: no-preference)'

/**
 * Lines of text that rise out of a mask, one after another. Pass `immediate`
 * for content that should play on page load instead of on scroll.
 */
export function Lines({
  lines,
  className,
  delay = 0,
  as: Tag = 'h1',
  immediate = false,
}: {
  lines: ReactNode[]
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'p'
  immediate?: boolean
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const inner = ref.current?.querySelectorAll<HTMLElement>('[data-line]')
      if (!inner?.length) return
      gsap.fromTo(
        inner,
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.09,
          delay,
          ...(immediate ? {} : { scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } }),
        },
      )
    })
    return () => mm.revert()
  }, { scope: ref })
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <span data-line className="block">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}

export function Reveal({ children, delay = 0, className, y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.from(ref.current, {
        autoAlpha: 0,
        y,
        duration: 0.9,
        ease: 'power3.out',
        delay,
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/** An image that drifts slightly slower than the page while it scrolls past. */
export function Parallax({
  src,
  alt,
  className,
  strength = 8,
  position,
}: {
  src: string
  alt: string
  className?: string
  strength?: number
  position?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -strength, scale: 1.12 },
        {
          yPercent: strength,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
    return () => mm.revert()
  }, { scope: ref })
  return (
    <div ref={ref} className={cx('image-frame relative', className)}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        style={{ objectPosition: position, willChange: 'transform' }}
        className="absolute inset-0 size-full object-cover"
        loading="lazy"
      />
    </div>
  )
}

/** A button that leans toward the cursor. */
export function Magnetic({ children, className, strength = 0.3 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const el = ref.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect()
        xTo((e.clientX - rect.left - rect.width / 2) * strength)
        yTo((e.clientY - rect.top - rect.height / 2) * strength)
      }
      const onLeave = () => {
        xTo(0)
        yTo(0)
      }
      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', onLeave)
      return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
      }
    })
    return () => mm.revert()
  }, { scope: ref })
  return (
    <div ref={ref} className={cx('inline-block', className)}>
      {children}
    </div>
  )
}

/** A number that counts up when it scrolls into view. */
export function Counter({
  to,
  prefix = '',
  suffix = '',
  className,
}: {
  to: number
  prefix?: string
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(() => {
    const el = ref.current
    if (!el) return
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const state = { value: 0 }
      el.textContent = `${prefix}0${suffix}`
      gsap.to(state, {
        value: to,
        duration: 1.6,
        ease: 'power2.out',
        snap: { value: 1 },
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(state.value)}${suffix}`
        },
      })
    })
    return () => mm.revert()
  }, { scope: ref })
  return (
    <span ref={ref} className={className}>
      {`${prefix}${to}${suffix}`}
    </span>
  )
}

/** Thin reading-progress bar tied to the scroll position. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } },
      )
    })
    return () => mm.revert()
  }, { scope: ref })
  return <div ref={ref} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent via-[#b09bff] to-[#ff8a63]" />
}
