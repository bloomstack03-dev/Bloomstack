'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Bloomstack delivered our photography website in under 2 weeks. The detail in how they showcased the portfolio was beyond what we expected — clients compliment the site every single day.",
    name: "Priya Sharma",
    role: "Professional Photographer",
    website: null,
    initials: "PS",
    color: "#7c3aed",
  },
  {
    id: 2,
    quote: "We needed a booking platform fast. Bloomstack built it quickly, optimised it for conversions, and our online visibility shot up in the very first month. Worth every rupee.",
    name: "Rahul Mohanty",
    role: "Founder, EazyDrivez",
    website: "https://eazydrivez.com",
    initials: "RM",
    color: "#FF6B35",
  },
  {
    id: 3,
    quote: "The website they built for our café is stunning. Customers tell us they were impressed before even walking in. It's genuinely been the best investment we've made for the business.",
    name: "Ananya Kulkarni",
    role: "Café Owner, Bhubaneswar",
    website: null,
    initials: "AK",
    color: "#F59E0B",
  },
  {
    id: 4,
    quote: "They understood our interior design brand from day one. The website reflects exactly who we are — refined, warm, and aspirational. We get more inquiries in a week than we used to in a month.",
    name: "Vikram Das",
    role: "Principal Designer, SJ Decors",
    website: "https://www.sjdecors.in",
    initials: "VD",
    color: "#10b981",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const navigate = (dir: number) => {
    setDirection(dir)
    setCurrent(prev => (prev + dir + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const variants = {
    enter:  (dir: number) => ({ x: dir > 0 ? 260 : -260, opacity: 0, scale: 0.88 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit:   (dir: number) => ({ x: dir > 0 ? -260 : 260, opacity: 0, scale: 0.88 }),
  }

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #0e0628 0%, #160840 28%, #0f1640 60%, #0a1230 100%)',
        padding: 'clamp(72px, 10vw, 120px) 16px',
      }}
    >
      {/* Top fade — blends with the section above */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none z-10"
        style={{ height: '120px', background: 'linear-gradient(to bottom, #18181f 0%, transparent 100%)' }}
      />

      {/* Bottom fade — blends with the footer section below */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
        style={{ height: '120px', background: 'linear-gradient(to top, #000000 0%, transparent 100%)' }}
      />

      {/* Central radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 75% 65% at 58% 42%, rgba(160,185,255,0.16) 0%, rgba(120,160,255,0.07) 40%, transparent 72%)',
        }}
      />

      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-[860px] mx-auto text-center">

        {/* Badge */}
        <motion.div
          className="inline-flex items-center px-5 py-[9px] rounded-full mb-8"
          style={{ border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.05)' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-[11px] font-bold tracking-[3px] uppercase" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Testimonials
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          className="font-archivo font-black text-white m-0 mb-5"
          style={{ fontSize: 'clamp(30px, 5.5vw, 62px)', lineHeight: 1.08, letterSpacing: '-0.02em' }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Loved by clients<br />and teams worldwide.
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="mx-auto mb-14 leading-[1.65]"
          style={{ color: 'rgba(255,255,255,0.45)', fontSize: '15px', maxWidth: '460px' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          Real feedback from real clients who trusted us to build their digital presence.
        </motion.p>

        {/* Carousel row */}
        <motion.div
          className="flex items-center justify-center gap-5 sm:gap-7"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Prev */}
          <button
            onClick={() => navigate(-1)}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-none cursor-pointer transition-all duration-200 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)' }}
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>

          {/* Card stack */}
          <div className="relative flex-1" style={{ maxWidth: '600px', minWidth: 0 }}>
            {/* Ghost cards stacking behind */}
            <div
              className="absolute inset-x-3 rounded-[18px]"
              style={{ top: '10px', bottom: '-10px', background: 'rgba(255,255,255,0.09)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.14)', zIndex: 1 }}
            />
            <div
              className="absolute inset-x-6 rounded-[18px]"
              style={{ top: '20px', bottom: '-20px', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.09)', zIndex: 0 }}
            />

            {/* Active card — clipped so slide animation doesn't overflow */}
            <div className="relative z-10 overflow-hidden rounded-[18px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-[18px] text-left"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(28px)',
                    WebkitBackdropFilter: 'blur(28px)',
                    border: '1px solid rgba(255,255,255,0.18)',
                    padding: 'clamp(24px, 4vw, 40px)',
                  }}
                >
                  <p
                    className="m-0 leading-[1.72] font-medium"
                    style={{ color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(14px, 1.6vw, 16px)' }}
                  >
                    &ldquo;{TESTIMONIALS[current].quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 mt-6 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-none"
                      style={{ background: TESTIMONIALS[current].color }}
                    >
                      {TESTIMONIALS[current].initials}
                    </div>
                    <div>
                      <div className="font-bold text-sm" style={{ color: 'rgba(255,255,255,0.9)' }}>{TESTIMONIALS[current].name}</div>
                      <div className="text-xs mt-[2px]" style={{ color: 'rgba(255,255,255,0.45)' }}>{TESTIMONIALS[current].role}</div>
                      {TESTIMONIALS[current].website && (
                        <a
                          href={TESTIMONIALS[current].website!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs no-underline hover:underline mt-[2px] inline-block"
                          style={{ color: 'rgba(197,242,60,0.7)' }}
                        >
                          Visit website ↗
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Next */}
          <button
            onClick={() => navigate(1)}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-none cursor-pointer transition-all duration-200 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)' }}
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </motion.div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
              className="rounded-full transition-all duration-300 cursor-pointer border-0"
              style={{
                width: i === current ? '24px' : '8px',
                height: '8px',
                background: i === current ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.25)',
              }}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        {/* Social proof + CTA */}
        <motion.p
          className="mt-10 mb-7 text-sm"
          style={{ color: 'rgba(255,255,255,0.38)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Join 50+ businesses who trusted us to build their website.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full text-sm font-bold no-underline transition-all duration-200 hover:scale-105 hover:bg-white/20"
            style={{
              padding: '14px 32px',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.22)',
              backdropFilter: 'blur(10px)',
              letterSpacing: '2px',
            }}
          >
            GET STARTED
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
