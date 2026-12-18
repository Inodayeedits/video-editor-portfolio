import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { site } from '../../data/site'
import { gsap, useGSAP } from '../lib/gsap'
import { cx } from '../lib/cx'

export function Nav() {
  const location = useLocation()
  const [hidden, setHidden] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 120)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useGSAP(() => {
    gsap.to(headerRef.current, {
      yPercent: hidden ? -100 : 0,
      duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.5,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }, { dependencies: [hidden], scope: headerRef })

  const link = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => cx('link-draw text-[14px] transition-colors', isActive || (to !== '/' && location.pathname.startsWith(to)) ? 'text-fg' : 'text-muted hover:text-fg')}
    >
      {label}
    </NavLink>
  )

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-40" style={{ willChange: 'transform' }}>
      <div className="mx-auto max-w-[1400px] px-4 pt-3 sm:px-6">
        <div className="flex h-14 items-center justify-between rounded-full border border-line bg-bg/70 px-4 backdrop-blur-xl sm:px-5">
          <Link to="/" className="flex items-center gap-2.5 text-[15px] font-medium">
            <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-[#f2efe9] ring-1 ring-fg/10">
              <img src="/images/logo.png" alt="" className="size-9 object-cover" />
            </span>
            {site.name}
          </Link>
          <nav className="flex items-center gap-5 sm:gap-7">
            {link('/#work', 'Work')}
            {link('/about', 'About')}
            <Link to="/#contact" className="link-draw text-[14px] text-muted transition-colors hover:text-fg">
              Contact
            </Link>
            <span className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[12px] text-muted lg:inline-flex">
              <span className="round size-1.5 rounded-full bg-accent" />
              Available for work
            </span>
          </nav>
        </div>
      </div>
    </header>
  )
}
