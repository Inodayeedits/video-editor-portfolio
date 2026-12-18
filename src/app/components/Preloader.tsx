import { useRef, useState } from 'react'

import { site } from '../../data/site'
import { gsap, useGSAP } from '../lib/gsap'

// A short counted reveal on first visit per tab. Everything is skipped when
// the user prefers reduced motion.
export function Preloader() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem('preloaded')
  })
  const rootRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLParagraphElement>(null)
  const countRef = useRef<HTMLParagraphElement>(null)

  useGSAP(() => {
    if (!show || !rootRef.current) return
    document.body.style.overflow = 'hidden'
    sessionStorage.setItem('preloaded', '1')
    const count = { value: 0 }
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        document.body.style.overflow = ''
        setShow(false)
      },
    })
    tl.from(nameRef.current, { autoAlpha: 0, y: 10, duration: 0.5 }, 0.1)
      .to(
        count,
        {
          value: 100,
          duration: 1.1,
          ease: 'power2.inOut',
          snap: { value: 1 },
          onUpdate: () => {
            if (countRef.current) countRef.current.textContent = String(count.value)
          },
        },
        0,
      )
      .to(rootRef.current, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '+=0.1')
    return () => {
      document.body.style.overflow = ''
    }
  }, { dependencies: [show], scope: rootRef })

  if (!show) return null
  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] flex items-end justify-between bg-bg p-6 text-fg sm:p-10">
      <p ref={nameRef} className="font-display text-[28px] sm:text-[40px]">
        {site.name}
      </p>
      <p ref={countRef} className="font-display tabular-nums text-[80px] leading-none text-accent sm:text-[140px]">
        0
      </p>
    </div>
  )
}
