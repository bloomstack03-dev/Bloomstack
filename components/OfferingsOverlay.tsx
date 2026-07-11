'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

interface Offering {
  id: string
  name: string
  category: string
  desc: string
  tags: string[]
  accent: string
  image: string
  demoUrl: string
}

const OFFERINGS: Offering[] = [
  {
    id: 'photography',
    name: 'Photography Website',
    category: 'Web · Creative Portfolio',
    desc: 'Stunning portfolio sites for photographers — full-bleed galleries, client proofing, booking forms and a clean aesthetic that lets the work speak.',
    tags: ['Portfolio', 'Gallery', 'Booking', 'Lightbox'],
    accent: '#a78bfa',
    image: '/images/photography.png',
    demoUrl: 'https://photography-iota-eosin.vercel.app/',
  },
  {
    id: 'cafe',
    name: 'Café & Restaurant Website',
    category: 'Web · Food & Hospitality',
    desc: 'Beautiful websites for cafés, restaurants and cloud kitchens — menu display, table reservations, online ordering and brand storytelling in one place.',
    tags: ['Menu', 'Reservations', 'Online Order', 'Brand'],
    accent: '#F59E0B',
    image: '/images/cafe.png',
    demoUrl: 'https://cafe-website-jade.vercel.app/',
  },
  {
    id: 'interior_design',
    name: 'Interior Design Website',
    category: 'Web · Luxury & Lifestyle',
    desc: 'Elegant portfolio websites for interior designers and architects — editorial project grids, service pages, curated galleries and lead-generation flows.',
    tags: ['Portfolio', 'Projects', 'Lead Gen', 'Editorial'],
    accent: '#C5F23C',
    image: '/images/interior_design.png',
    demoUrl: 'https://interior-design-website-rho.vercel.app/',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Store',
    category: 'Web · Shopping',
    desc: 'Full-featured online stores with product listings, cart, checkout, payment gateway integration and an admin dashboard to manage orders and inventory.',
    tags: ['Products', 'Cart', 'Payments', 'Dashboard'],
    accent: '#FF6B35',
    image: '/images/ecommerce.png',
    demoUrl: 'https://eazydrivez.com',
  },
  {
    id: 'marriage_event',
    name: 'Wedding & Event Website',
    category: 'Web · Events',
    desc: 'Bespoke wedding and event websites — RSVP management, countdown timers, venue info, photo galleries and a personalised design for every couple.',
    tags: ['RSVP', 'Gallery', 'Countdown', 'Custom Design'],
    accent: '#f472b6',
    image: '/images/marriage_event.png',
    demoUrl: 'https://marriege-event-management.vercel.app/',
  },
  {
    id: 'furniture',
    name: 'Furniture & Home Decor Store',
    category: 'Web · E-Commerce',
    desc: 'Elegant online stores for furniture and home décor brands — product catalogues, room visualisations, filter by style, and a seamless checkout experience.',
    tags: ['Product Catalogue', 'E-Commerce', 'Filter & Search', 'Brand'],
    accent: '#92400e',
    image: '/images/furniture.png',
    demoUrl: 'https://furniture-website-7ikz.vercel.app/',
  },
]

interface Props { onClose: () => void }

export default function OfferingsOverlay({ onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)

  const handleClose = () => {
    gsap.to(panelRef.current, { y: '100%', duration: 0.65, ease: 'power4.in', onComplete: onClose })
  }

  useEffect(() => {
    gsap.fromTo(panelRef.current, { y: '100%' }, { y: '0%', duration: 0.75, ease: 'power4.out', clearProps: 'transform' })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={panelRef}
      className="fixed left-0 right-0 bottom-0 z-[200] overflow-y-auto"
      data-lenis-prevent
      style={{ top: 'var(--banner-h, 0px)', background: 'var(--dark)', willChange: 'transform' }}
    >
      {/* ── Sticky top bar ── */}
      <div
        className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-7 h-[60px]"
        style={{ background: 'var(--nav-bg)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="flex items-center gap-3">
          <span className="w-[20px] h-[20px] text-purple flex-none">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
          </span>
          <span className="text-xs font-bold tracking-[2px] uppercase text-muted">What We Offer</span>
        </div>
        <button
          onClick={handleClose}
          className="flex items-center gap-2 text-sm font-semibold text-muted cursor-pointer
                     bg-transparent border-0 hover:text-[color:var(--text)] transition-colors group"
        >
          <span className="hidden sm:inline">Close</span>
          <span className="w-9 h-9 rounded-full flex items-center justify-center border border-white/20 group-hover:border-white/50 transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[15px] h-[15px]">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </span>
        </button>
      </div>

      {/* ── Hero ── */}
      <div className="relative overflow-hidden px-4 sm:px-7 pt-6 sm:pt-12 pb-6 sm:pb-10 max-w-[1280px] mx-auto">
        <div
          className="absolute top-0 left-0 font-archivo font-black leading-none select-none pointer-events-none"
          style={{ fontSize: 'clamp(60px, 14vw, 180px)', color: 'white', opacity: 0.025, lineHeight: 0.88 }}
        >
          DELIVER
        </div>

        <motion.p
          className="font-bold text-xs tracking-[2.5px] relative z-[1]"
          style={{ color: '#b49ee8' }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          WHAT WE CAN BUILD FOR YOU
        </motion.p>

        <motion.h1
          className="font-archivo font-black leading-[0.95] tracking-tight text-white m-0 mt-4 relative z-[1]"
          style={{ fontSize: 'clamp(36px, 5.5vw, 76px)' }}
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Websites & apps we{' '}
          <span className="bg-lime text-dark px-[0.1em] rounded-[10px] inline-block" style={{ transform: 'rotate(-1.5deg)' }}>
            deliver
          </span>
        </motion.h1>

        <motion.p
          className="mt-5 text-[15px] leading-[1.6] max-w-[520px] relative z-[1]"
          style={{ color: 'var(--text-dim)' }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          Pick a category — then get in touch and we&apos;ll build yours from scratch.
        </motion.p>
      </div>

      {/* divider */}
      <motion.div
        className="h-px mx-7"
        style={{ background: 'var(--border)' }}
        initial={{ scaleX: 0, originX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      />

      {/* ── Cards ── */}
      <div className="px-4 sm:px-7 py-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          {OFFERINGS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-[20px] overflow-hidden flex flex-col"
              style={{ background: '#ffffff', border: '1px solid #e5e7eb' }}
            >
              {/* ── Image ── */}
              <div className="relative w-full overflow-hidden" style={{ height: '340px' }}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* arrow link button */}
                <a
                  href={item.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center no-underline transition-all duration-200 hover:scale-110"
                  style={{ background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.15)' }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="#0b0b0b" strokeWidth="2.2"
                    strokeLinecap="round" strokeLinejoin="round" className="w-[14px] h-[14px]">
                    <line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/>
                  </svg>
                </a>
              </div>

              {/* ── Content ── */}
              <div className="flex flex-col gap-4 p-7">
                {/* category */}
                <p className="text-[11px] font-bold tracking-[2px] uppercase m-0" style={{ color: item.accent }}>
                  {item.category}
                </p>

                {/* title */}
                <h3 className="font-archivo font-black text-[26px] leading-tight m-0" style={{ color: '#0b0b0b' }}>
                  {item.name}
                </h3>

                {/* desc */}
                <p className="text-[14px] leading-[1.7] m-0" style={{ color: '#6b7280' }}>
                  {item.desc}
                </p>

                {/* tags */}
                <div className="flex flex-wrap gap-2 mt-1">
                  {item.tags.map(tag => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-[6px] text-[12px] font-medium px-3 py-[5px] rounded-full"
                      style={{ background: '#f3f4f6', color: '#374151', border: '1px solid #e5e7eb' }}
                    >
                      <span className="w-[6px] h-[6px] rounded-full flex-none" style={{ background: item.accent }} />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex gap-3 mt-2">
                  <a
                    href={item.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-[13px] rounded-[10px] text-[13px] font-bold no-underline transition-all duration-200 hover:opacity-80"
                    style={{ background: '#f3f4f6', color: '#0b0b0b', border: '1px solid #e5e7eb' }}
                  >
                    View Demo
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round" className="w-[12px] h-[12px]">
                      <line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/>
                    </svg>
                  </a>
                  <a
                    href="/contact"
                    className="flex-1 flex items-center justify-center py-[13px] rounded-[10px] text-[13px] font-bold no-underline transition-all duration-200 hover:opacity-90"
                    style={{ background: item.accent, color: '#0b0b0b' }}
                  >
                    Build this for me
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── CTA banner ── */}
        <motion.div
          className="mt-14 rounded-[24px] p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{ background: 'linear-gradient(135deg, #1a0a3c 0%, #2d0a8a 100%)', border: '1px solid rgba(124,58,237,0.3)' }}
          initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <h2 className="font-archivo font-black text-white m-0 mb-2" style={{ fontSize: 'clamp(22px, 3vw, 36px)' }}>
              Don&apos;t see what you need?
            </h2>
            <p className="m-0 text-[15px] leading-[1.6]" style={{ color: 'rgba(255,255,255,0.55)' }}>
              We build custom solutions. Tell us your idea and we&apos;ll make it happen.
            </p>
          </div>
          <a
            href="/contact"
            className="flex-none inline-flex items-center gap-2 px-7 py-[14px] rounded-full text-sm font-bold no-underline transition-all duration-200 hover:scale-105"
            style={{ background: '#C5F23C', color: '#0b0b0b' }}
          >
            Let&apos;s Talk
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" className="w-[13px] h-[13px]">
              <line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/>
            </svg>
          </a>
        </motion.div>
      </div>
    </div>
  )
}
