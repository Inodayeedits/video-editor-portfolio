import { useRef } from 'react'

import type { Project } from '../../data/site'
import { watchLabel } from '../../data/site'
import { gsap, useGSAP } from '../lib/gsap'

export function WorkCard({ project }: { project: Project }) {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const link = linkRef.current
    const media = mediaRef.current
    const pill = pillRef.current
    if (!link || !media || !pill) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set(pill, { autoAlpha: 0, scale: 0.8, xPercent: -50, yPercent: -50 })
      const xTo = gsap.quickTo(pill, 'x', { duration: 0.35, ease: 'power3.out' })
      const yTo = gsap.quickTo(pill, 'y', { duration: 0.35, ease: 'power3.out' })
      const onMove = (e: MouseEvent) => {
        const rect = link.getBoundingClientRect()
        xTo(e.clientX - rect.left)
        yTo(e.clientY - rect.top)
      }
      const onEnter = () => {
        gsap.to(media, { scale: 1.045, duration: 1.1, ease: 'power3.out', overwrite: 'auto' })
        gsap.to(pill, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power2.out', overwrite: 'auto' })
      }
      const onLeave = () => {
        gsap.to(media, { scale: 1, duration: 0.9, ease: 'power3.out', overwrite: 'auto' })
        gsap.to(pill, { autoAlpha: 0, scale: 0.8, duration: 0.25, ease: 'power2.out', overwrite: 'auto' })
      }
      link.addEventListener('mousemove', onMove)
      link.addEventListener('mouseenter', onEnter)
      link.addEventListener('mouseleave', onLeave)
      return () => {
        link.removeEventListener('mousemove', onMove)
        link.removeEventListener('mouseenter', onEnter)
        link.removeEventListener('mouseleave', onLeave)
      }
    })
    return () => mm.revert()
  }, { scope: linkRef })

  return (
    <div data-card>
      <a
        ref={linkRef}
        href={project.link ?? `/work/${project.slug}`}
        target={project.link ? '_blank' : undefined}
        rel={project.link ? 'noreferrer' : undefined}
        className="group relative block"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-image bg-surface-2 ring-1 ring-white/10">
          <div ref={mediaRef} className="absolute inset-0" style={{ willChange: 'transform' }}>
            <video
              src={project.preview}
              poster={project.cover}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={`${project.title} preview clip`}
              className="size-full object-cover"
            />
          </div>
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-bg/80 px-3 py-1.5 text-[13px] font-medium tabular-nums text-fg ring-1 ring-white/10 backdrop-blur-md">
            {project.views ?? project.length}
          </span>
          <span
            ref={pillRef}
            aria-hidden
            style={{ willChange: 'transform, opacity' }}
            className="pointer-events-none absolute left-0 top-0 hidden items-center whitespace-nowrap rounded-full bg-fg px-4 py-2.5 text-[13px] font-medium text-bg opacity-0 md:flex"
          >
            {watchLabel(project)}
          </span>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[28px] transition-colors duration-300 group-hover:text-accent sm:text-[32px]">{project.title}</h3>
          <p className="shrink-0 text-[13.5px] text-muted">
            {project.category}
            {project.year && <span className="ml-3 tabular-nums text-faint">{project.year}</span>}
          </p>
        </div>
      </a>
    </div>
  )
}
