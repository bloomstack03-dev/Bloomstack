'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function Navbar({ onOpenAbout, onOpenProducts, onOpenFAQ, onOpenOfferings }: {
  onOpenAbout?: () => void
  onOpenProducts?: () => void
  onOpenFAQ?: () => void
  onOpenOfferings?: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const pathname = usePathname()
  const close = () => setMenuOpen(false)

  const navLinks = [
    { label: 'About',      action: onOpenAbout },
    { label: 'Products',   action: onOpenProducts },
    { label: 'Offerings',  action: onOpenOfferings },
    { label: 'Services',   href: '/services' },
    { label: 'FAQ',        action: onOpenFAQ },
  ]

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 right-0 z-50"
      style={{ top: 'calc(var(--banner-h, 0px) + 16px)', padding: '0 16px' }}
    >
      <div style={{ maxWidth: '1180px', margin: '0 auto' }}>

        {/* ── Main pill ── */}
        <div
          className="flex items-center justify-between"
          style={{
            height: '64px',
            padding: '0 10px 0 14px',
            background: scrolled ? 'rgba(8,4,20,0.88)' : 'rgba(255,255,255,0.10)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderRadius: '9999px',
            border: scrolled ? '1px solid rgba(255,255,255,0.10)' : '1px solid rgba(255,255,255,0.18)',
            boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.4)' : '0 4px 24px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.12)',
            transition: 'background 0.3s ease, box-shadow 0.3s ease, border 0.3s ease',
          }}
        >

          {/* ── Left: logo + name ── */}
          <Link href="/" className="flex items-center gap-1 no-underline flex-none">
            <Image
              src="/images/bloomstack_logo.png"
              alt="Bloomstack"
              width={480}
              height={128}
              className="w-auto object-contain"
              style={{ mixBlendMode: 'screen', height: '48px', display: 'block' }}
              priority
            />
            <span className="hidden sm:block font-archivo font-black text-[15px] tracking-[1.5px] uppercase text-white">
              Bloomstack
            </span>
          </Link>

          {/* ── Center: nav links ── */}
          <nav
            className="hidden lg:flex items-center gap-[2px]"
            onMouseLeave={() => setHoveredItem(null)}
          >
            {navLinks.map(item => {
              const isHov = hoveredItem === item.label
              const isAct = item.href ? pathname === item.href : false
              const lit   = isHov || isAct

              const inner = (
                <>
                  {lit && (
                    <motion.span
                      layoutId="nav-highlight"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.14)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-[1]">{item.label}</span>
                </>
              )

              return item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="relative px-[14px] py-[7px] rounded-full text-[13.5px] font-medium no-underline transition-colors duration-150"
                  style={{ color: lit ? '#fff' : 'rgba(255,255,255,0.7)' }}
                  onMouseEnter={() => setHoveredItem(item.label)}
                >
                  {inner}
                </Link>
              ) : (
                <button
                  key={item.label}
                  onClick={item.action}
                  className="relative px-[14px] py-[7px] rounded-full text-[13.5px] font-medium bg-transparent border-0 cursor-pointer transition-colors duration-150"
                  style={{ color: lit ? '#fff' : 'rgba(255,255,255,0.7)' }}
                  onMouseEnter={() => setHoveredItem(item.label)}
                >
                  {inner}
                </button>
              )
            })}
          </nav>

          {/* ── Right: CTA + hamburger ── */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center gap-[6px] px-[18px] py-[9px] rounded-full text-[13.5px] font-semibold no-underline transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.92)',
                color: '#0b0b0b',
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#fff' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.92)' }}
            >
              Get Started
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round" className="w-[12px] h-[12px]">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>

            {/* Hamburger */}
            <button
              className="lg:hidden w-9 h-9 flex items-center justify-center bg-transparent border-0 cursor-pointer rounded-full"
              style={{ background: 'rgba(255,255,255,0.1)' }}
              onClick={() => setMenuOpen(m => !m)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.svg key="close" viewBox="0 0 24 24" fill="none" stroke="white"
                    strokeWidth="2.5" strokeLinecap="round" className="w-[18px] h-[18px]"
                    initial={{ rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 45, opacity: 0 }} transition={{ duration: 0.18 }}>
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </motion.svg>
                ) : (
                  <motion.svg key="menu" viewBox="0 0 24 24" fill="none" stroke="white"
                    strokeWidth="2.5" strokeLinecap="round" className="w-[18px] h-[18px]"
                    initial={{ rotate: 45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -45, opacity: 0 }} transition={{ duration: 0.18 }}>
                    <line x1="4" y1="7" x2="20" y2="7"/>
                    <line x1="4" y1="12" x2="20" y2="12"/>
                    <line x1="4" y1="17" x2="20" y2="17"/>
                  </motion.svg>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden mt-2 rounded-[20px] overflow-hidden"
              style={{
                background: 'rgba(10,5,30,0.96)',
                border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(24px)',
              }}
            >
              <div className="flex flex-col px-2 py-2">
                {[
                  { label: 'About',         action: () => { onOpenAbout?.();     close() } },
                  { label: 'Products',      action: () => { onOpenProducts?.();  close() } },
                  { label: 'What We Offer', action: () => { onOpenOfferings?.(); close() } },
                  { label: 'Services',      href: '/services' },
                  { label: 'FAQ',           action: () => { onOpenFAQ?.();       close() } },
                  { label: 'Contact',       href: '/contact' },
                ].map(item =>
                  item.href ? (
                    <Link key={item.label} href={item.href} onClick={close}
                      className="px-4 py-[12px] text-sm font-medium no-underline rounded-xl"
                      style={{ color: 'rgba(255,255,255,0.8)' }}>
                      {item.label}
                    </Link>
                  ) : (
                    <button key={item.label} onClick={item.action}
                      className="px-4 py-[12px] text-sm font-medium text-left bg-transparent border-0 cursor-pointer rounded-xl"
                      style={{ color: 'rgba(255,255,255,0.8)' }}>
                      {item.label}
                    </button>
                  )
                )}
                <div className="px-2 pt-1 pb-2 mt-1">
                  <Link href="/contact" onClick={close}
                    className="flex items-center justify-center gap-2 py-[12px] rounded-full text-sm font-semibold text-white no-underline"
                    style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}>
                    Get Started
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round" className="w-[12px] h-[12px]">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.header>
  )
}
