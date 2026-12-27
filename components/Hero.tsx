'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

const CARDS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="11" r="3"/><path d="M3 17l4-4 3 3 4-5 4 6"/>
      </svg>
    ),
    iconBg: '#ede9fe', iconColor: '#7c3aed',
    text: 'How do we build a photography website that truly stands out?',
    meta: '12 demos available',
    views: '2 week delivery',
    rotate: -11, x: -255, z: 1, size: 'sm',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="9"/><path d="M12 3a15 15 0 0 1 0 18M3 12h18M4 7h16M4 17h16"/>
      </svg>
    ),
    iconBg: '#e0e7ff', iconColor: '#4f46e5',
    text: 'What makes a café or restaurant website convert visitors into customers?',
    meta: '50+ clients served',
    views: 'Live demo available',
    rotate: 0, x: 0, z: 10, size: 'lg',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
    iconBg: '#fef3c7', iconColor: '#d97706',
    text: 'Is it possible to grow my business with just a great e-commerce store?',
    meta: '8 demos available',
    views: 'Fast delivery',
    rotate: 11, x: 255, z: 1, size: 'sm',
  },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden flex flex-col"
      style={{ minHeight: '100dvh' }}
    >
      {/* ── Gradient background ── */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(130deg, #dcd6f7 0%, #ece8fb 20%, #f5f0ff 45%, #fdf6ee 72%, #faf1e0 100%)',
        }}
      />

      {/* ── Dashed grid overlay ── */}
      <div
        className="absolute inset-0 -z-[5] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(130,110,190,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(130,110,190,0.13) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, black 40%, transparent 100%)',
        }}
      />

      {/* ── Floating element: purple heart pill (top-right) ── */}
      <motion.div
        className="absolute hidden sm:flex items-center justify-center rounded-[22px] shadow-xl"
        style={{ top: '18%', right: '7%', width: 60, height: 60, background: '#b09fec' }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
        transition={{ opacity: { duration: 0.5, delay: 1.2 }, scale: { duration: 0.5, delay: 1.2 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 } }}
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-[26px] h-[26px]">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </motion.div>

      {/* ── Floating element: yellow star circle (left-center) ── */}
      <motion.div
        className="absolute hidden sm:flex items-center justify-center rounded-full shadow-lg"
        style={{ top: '46%', left: '5%', width: 58, height: 58, background: '#f6c344' }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1, y: [0, 10, 0] }}
        transition={{ opacity: { duration: 0.5, delay: 1.4 }, scale: { duration: 0.5, delay: 1.4 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 } }}
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-[22px] h-[22px]">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      </motion.div>

      {/* ── Floating element: small purple dot (right-center) ── */}
      <motion.div
        className="absolute hidden sm:block rounded-full"
        style={{ top: '58%', right: '10%', width: 16, height: 16, background: '#a78bfa' }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* ── Floating element: green arrow pill (bottom-left of center) ── */}
      <motion.div
        className="absolute hidden md:flex items-center justify-center rounded-full shadow-md"
        style={{ top: '35%', left: '13%', width: 46, height: 46, background: '#6ee7b7' }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1, rotate: [0, 15, 0] }}
        transition={{ opacity: { duration: 0.5, delay: 1.6 }, scale: { duration: 0.5, delay: 1.6 }, rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 } }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/>
        </svg>
      </motion.div>

      {/* ── Main content ── */}
      <div
        className="flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-8"
        style={{ paddingTop: 'calc(var(--banner-h, 0px) + 120px)', paddingBottom: '16px' }}
      >
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-5 py-[9px] rounded-full mb-7 text-[11px] font-bold tracking-[2.5px] uppercase font-inter"
          style={{
            background: 'rgba(124,58,237,0.1)',
            color: '#7c3aed',
            border: '1px solid rgba(124,58,237,0.2)',
          }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
        >
          <span className="w-[6px] h-[6px] rounded-full inline-block" style={{ background: '#7c3aed' }} />
          Best Web &amp; App Development Agency in India
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="mx-auto m-0"
          style={{
            fontFamily: 'var(--font-instrument), Georgia, serif',
            fontWeight: 400,
            fontSize: 'clamp(40px, 6.8vw, 86px)',
            lineHeight: 1.08,
            maxWidth: '860px',
            color: '#0f0a1e',
          }}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Your brand deserves<br />
          <span
            className="italic"
            style={{
              background: 'linear-gradient(90deg, #7c3aed 0%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            a website that converts
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-5 sm:mt-6 leading-[1.72] mx-auto font-inter"
          style={{ color: '#6b7280', maxWidth: '460px', fontSize: 'clamp(14px, 1.6vw, 17px)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          We craft high-performance websites, mobile apps, and UI/UX designs for startups and businesses across India — Bhubaneswar's top web &amp; app development agency.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mt-8 sm:mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-[14px] rounded-full text-sm font-bold text-white no-underline relative overflow-hidden group/btn"
            style={{
              background: 'linear-gradient(110deg, #0f0a1e 0%, #2d1b6b 50%, #0f0a1e 100%)',
              backgroundSize: '200% 100%',
              boxShadow: '0 4px 24px rgba(15,10,30,0.28), 0 0 0 0 rgba(124,58,237,0)',
              transition: 'transform 0.2s ease, box-shadow 0.3s ease, background-position 0.5s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.backgroundPosition = '100% 0'
              ;(e.currentTarget as HTMLElement).style.transform = 'scale(1.05)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '0 4px 28px rgba(15,10,30,0.32), 0 0 20px rgba(124,58,237,0.28)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.backgroundPosition = '0% 0'
              ;(e.currentTarget as HTMLElement).style.transform = 'scale(1)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(15,10,30,0.28), 0 0 0 0 rgba(124,58,237,0)'
            }}
          >
            Get Started
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="w-[13px] h-[13px] transition-transform duration-300 group-hover/btn:translate-x-0.5">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/>
            </svg>
          </Link>

          <button
            onClick={() => document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-7 py-[14px] rounded-full text-sm font-bold cursor-pointer border-0 transition-all duration-200 hover:scale-105"
            style={{
              color: '#0f0a1e',
              background: 'rgba(255,255,255,0.75)',
              boxShadow: '0 2px 12px rgba(15,10,30,0.1), inset 0 0 0 1.5px rgba(15,10,30,0.15)',
              backdropFilter: 'blur(8px)',
            }}
          >
            Explore Work
          </button>
        </motion.div>
      </div>

      {/* ── Fan cards — mobile: center card only ── */}
      <div className="md:hidden flex justify-center px-6 pb-14" style={{ marginTop: '-10px' }}>
        <motion.div
          className="flex flex-col rounded-[20px] overflow-hidden w-full"
          style={{
            maxWidth: 300,
            height: 210,
            background: '#ffffff',
            boxShadow: '0 20px 60px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.1)',
            padding: '20px',
          }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center justify-center rounded-full flex-none mb-3 mx-auto"
            style={{ width: 40, height: 40, background: CARDS[1].iconBg, color: CARDS[1].iconColor }}>
            {CARDS[1].icon}
          </div>
          <p className="m-0 flex-1 text-center font-instrument"
            style={{ fontSize: 15, lineHeight: 1.45, color: '#0f0a1e', fontWeight: 400 }}>
            {CARDS[1].text}
          </p>
          <div className="flex items-center justify-center gap-2 mt-3 pt-3 font-inter"
            style={{ borderTop: '1px solid #f0eef8' }}>
            <span style={{ color: '#7c3aed', fontSize: 11, fontWeight: 600 }}>{CARDS[1].meta}</span>
            <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#d1d5db', display: 'inline-block', flexShrink: 0 }} />
            <span style={{ color: '#9ca3af', fontSize: 11 }}>{CARDS[1].views}</span>
          </div>
        </motion.div>
      </div>

      {/* ── Fan cards — desktop: full fan layout ── */}
      <div
        className="hidden md:flex relative w-full items-end justify-center"
        style={{ height: 'clamp(220px, 30vw, 340px)', marginTop: '-10px', paddingBottom: '60px' }}
      >
        {CARDS.map((card, i) => {
          const isCenter = i === 1
          const w = isCenter ? 'clamp(210px, 23vw, 290px)' : 'clamp(170px, 19vw, 240px)'
          const h = isCenter ? 'clamp(200px, 22vw, 280px)' : 'clamp(170px, 18vw, 220px)'
          const offsetX = isCenter ? 145 : 120

          return (
            <motion.div
              key={i}
              className="absolute flex flex-col rounded-[20px] overflow-hidden"
              style={{
                width: w,
                height: h,
                bottom: isCenter ? '-10px' : '-24px',
                left: `calc(50% + ${card.x}px - ${offsetX}px)`,
                zIndex: card.z,
                transformOrigin: 'bottom center',
                rotate: `${card.rotate}deg`,
                background: '#ffffff',
                boxShadow: isCenter
                  ? '0 20px 60px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.1)'
                  : '0 10px 36px rgba(0,0,0,0.12)',
                padding: 'clamp(14px, 2vw, 22px)',
              }}
              initial={{ opacity: 0, y: 80, rotate: `${card.rotate * 1.6}deg` }}
              animate={{ opacity: 1, y: 0, rotate: `${card.rotate}deg` }}
              transition={{ duration: 1, delay: 0.9 + i * 0.13, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="flex items-center justify-center rounded-full flex-none mb-3"
                style={{
                  width: isCenter ? 40 : 34,
                  height: isCenter ? 40 : 34,
                  background: card.iconBg,
                  color: card.iconColor,
                  alignSelf: 'center',
                }}
              >
                {card.icon}
              </div>
              <p
                className="m-0 flex-1 text-center font-instrument"
                style={{
                  fontSize: isCenter ? 'clamp(13px, 1.5vw, 17px)' : 'clamp(11px, 1.3vw, 14px)',
                  lineHeight: 1.45,
                  color: '#0f0a1e',
                  fontWeight: 400,
                }}
              >
                {card.text}
              </p>
              <div
                className="flex items-center justify-center gap-2 mt-3 pt-3 font-inter"
                style={{ borderTop: '1px solid #f0eef8' }}
              >
                <span style={{ color: '#7c3aed', fontSize: 'clamp(9px, 1vw, 11px)', fontWeight: 600 }}>
                  {card.meta}
                </span>
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#d1d5db', display: 'inline-block', flexShrink: 0 }} />
                <span style={{ color: '#9ca3af', fontSize: 'clamp(9px, 1vw, 11px)' }}>
                  {card.views}
                </span>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* ── Bottom gradient — blends hero into dark section below ── */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: '180px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(24,24,31,0.55) 60%, #18181f 100%)',
          zIndex: 20,
        }}
      />
    </section>
  )
}
