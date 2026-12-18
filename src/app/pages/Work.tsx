import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects, watchLabel, type Project } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'
import { gsap, useGSAP } from '../lib/gsap'

export function Work() {
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (!project) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(rootRef)
      const tl = gsap.timeline({ defaults: { duration: 0.9, ease: 'power3.out' } })
      tl.from(q('[data-work-back]'), { autoAlpha: 0, y: 10, duration: 0.5 }, 0)
        .from(q('[data-work-index]'), { autoAlpha: 0, y: 10, duration: 0.5 }, 0.1)
        .from(q('[data-work-summary]'), { autoAlpha: 0, y: 16 }, 0.25)
        .from(q('[data-work-media]'), { autoAlpha: 0, y: 30, scale: 0.98, duration: 1.1 }, 0.2)
    })
    return () => mm.revert()
  }, { dependencies: [project?.slug], scope: rootRef })

  if (!project) return <Navigate to="/" replace />
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]
  const projectNo = String(index + 1).padStart(2, '0')
  const total = String(projects.length).padStart(2, '0')

  return (
    <article ref={rootRef} className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <div data-work-back>
        <Link to="/#work" className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-4 text-[13px] text-muted transition-colors hover:border-line-strong hover:text-fg">
          <ArrowLeft className="size-4" />
          All work
        </Link>
      </div>

      <p data-work-index className="mt-10 text-[12px] uppercase tracking-[0.2em] text-accent">
        Project {projectNo} / {total}
      </p>

      <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Lines immediate as="h1" delay={0.05} className="font-display text-[clamp(56px,10vw,150px)]" lines={[project.title]} />
        <div data-work-summary className="max-w-md text-pretty text-[17px] leading-relaxed text-muted lg:pb-4">
          {project.summary}
        </div>
      </div>

      <div data-work-media className="relative mt-12 overflow-hidden rounded-[32px] bg-surface-2 ring-1 ring-white/10">
        <Parallax src={project.cover} alt={project.title} className="aspect-[16/10] sm:aspect-[16/9]" strength={5} />
        <span className="absolute left-5 top-5 inline-flex items-center rounded-full bg-bg/80 px-3.5 py-2 text-[14px] font-medium text-fg ring-1 ring-white/10 backdrop-blur-md">
          {project.views ?? project.length}
        </span>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-24">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 text-[14px] lg:grid-cols-1">
            {[
              ['Category', project.category],
              ...(project.views ? [['Views', project.views]] : []),
              ['Length', project.length],
              ['Tools', project.role.join(', ')],
              ['Delivered', project.deliverables.join(', ')],
            ].map(([label, value]) => (
              <div key={label} className="border-t border-line pt-3">
                <dt className="text-[12px] uppercase tracking-[0.12em] text-faint">{label}</dt>
                <dd className="mt-1.5 text-fg">{value}</dd>
              </div>
            ))}
            {project.link && (
              <div className="border-t border-line pt-3">
                <a href={project.link} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1 font-medium">
                  {watchLabel(project)}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            )}
          </dl>
        </Reveal>
        <div className="max-w-2xl">
          {project.body.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={`text-pretty leading-relaxed text-fg/90 ${i === 0 ? 'font-display text-[28px] leading-[1.2] sm:text-[36px]' : 'mt-6 text-[17px] text-muted'}`}>{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-16">
        <div className="image-frame aspect-video rounded-image ring-1 ring-white/10">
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
      </Reveal>

      <NextProjectLink next={next} />
    </article>
  )
}

function NextProjectLink({ next }: { next: Project }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useGSAP(() => {
    const link = ref.current
    if (!link) return
    const title = link.querySelector<HTMLElement>('[data-next-title]')
    const image = link.querySelector<HTMLElement>('[data-next-img]')
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const enter = () => {
        if (title) gsap.to(title, { x: 12, duration: 0.7, ease: 'power3.out', overwrite: 'auto' })
        if (image) gsap.to(image, { scale: 1.05, duration: 0.9, ease: 'power3.out', overwrite: 'auto' })
      }
      const leave = () => {
        if (title) gsap.to(title, { x: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' })
        if (image) gsap.to(image, { scale: 1, duration: 0.8, ease: 'power3.out', overwrite: 'auto' })
      }
      link.addEventListener('mouseenter', enter)
      link.addEventListener('mouseleave', leave)
      return () => {
        link.removeEventListener('mouseenter', enter)
        link.removeEventListener('mouseleave', leave)
      }
    })
    return () => mm.revert()
  }, { scope: ref })

  return (
    <Link ref={ref} to={`/work/${next.slug}`} className="group mt-32 block border-t border-line pt-10">
      <p className="text-[12px] uppercase tracking-[0.2em] text-accent">Next project</p>
      <div className="mt-3 flex items-end justify-between gap-6">
        <h2 data-next-title className="font-display text-[clamp(44px,8vw,120px)]">
          {next.title}
        </h2>
        <span className="image-frame hidden aspect-[4/3] w-[260px] shrink-0 rounded-[20px] ring-1 ring-white/10 sm:block">
          <img data-next-img src={next.cover} alt="" className="size-full object-cover" style={{ willChange: 'transform' }} />
        </span>
      </div>
    </Link>
  )
}
