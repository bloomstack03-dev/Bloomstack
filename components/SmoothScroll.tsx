'use client'
import { useEffect } from 'react'
import LocomotiveScroll from 'locomotive-scroll'

export default function SmoothScroll() {
  useEffect(() => {
    const scroll = new LocomotiveScroll({
      lenisOptions: {
        duration: 1.2,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.5,
        infinite: false,
      },
      autoStart: true,
    })

    return () => {
      scroll.destroy()
    }
  }, [])

  return null
}
