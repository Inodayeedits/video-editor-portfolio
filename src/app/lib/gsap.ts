import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register once at app level. All plugins ship in the public gsap package.
gsap.registerPlugin(useGSAP, ScrollTrigger)
gsap.defaults({ duration: 0.8, ease: 'power3.out' })

export { gsap, ScrollTrigger, useGSAP }
