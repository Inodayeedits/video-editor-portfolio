import { useEffect, useRef } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { ScrollProgress } from './components/motion'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { gsap, useGSAP } from './lib/gsap'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Work } from './pages/Work'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const timer = window.setTimeout(() => target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 50)
        return () => window.clearTimeout(timer)
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        mainRef.current,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity,visibility' },
      )
    })
    return () => mm.revert()
  }, { dependencies: [location.pathname], scope: mainRef })
  return (
    <main ref={mainRef}>
      <Routes location={location}>
        <Route index element={<Home />} />
        <Route path="work/:slug" element={<Work />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <ScrollProgress />
      <ScrollManager />
      <Nav />
      <Pages />
      <Footer />
    </BrowserRouter>
  )
}
