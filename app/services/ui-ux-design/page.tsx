import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'UI/UX Design Agency in India — Figma Design & Prototyping | Bloomstack',
  description:
    'Bloomstack is a UI/UX design agency offering Figma design, prototyping, design systems, and full developer handoff for web and mobile products. Based in Bhubaneswar, India — serving startups worldwide.',
  alternates: { canonical: 'https://bloomstack.in/services/ui-ux-design' },
  keywords: [
    'UI UX design agency India',
    'Figma design Bhubaneswar',
    'UX design company Odisha',
    'product design agency India',
    'mobile UI design India',
    'website UI design Bhubaneswar',
    'design system India',
    'prototype design India',
    'affordable UX design India',
    'startup UI design India',
  ],
  openGraph: {
    title: 'UI/UX Design Agency in India | Bloomstack',
    description: 'Figma design, prototyping, and design systems for web and mobile — pixel-perfect and developer-ready.',
    url: 'https://bloomstack.in/services/ui-ux-design',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
  },
}

const SERVICES = [
  {
    title: 'Product UI Design',
    desc: 'Complete UI design in Figma — from visual direction through to polished, developer-ready screens for web and mobile.',
    tags: ['Figma', 'High-fidelity UI', 'Component Library'],
  },
  {
    title: 'UX Research & Wireframing',
    desc: 'We map user journeys, run heuristic evaluations, and create wireframes that validate structure before visual design begins.',
    tags: ['User Flows', 'Wireframes', 'Usability Testing'],
  },
  {
    title: 'Design Systems',
    desc: 'Scalable design systems built in Figma with tokens, components, and documentation — used consistently by your dev and design teams.',
    tags: ['Tokens', 'Component Library', 'Documentation'],
  },
  {
    title: 'Prototype & Handoff',
    desc: 'Clickable prototypes for stakeholder sign-off and complete developer handoff with specs, assets, and redlines.',
    tags: ['Interactive Prototypes', 'Dev Handoff', 'Asset Export'],
  },
]

const FAQS = [
  {
    q: 'What tools do you use for UI/UX design?',
    a: 'Our primary tool is Figma for all UI design, prototyping, and handoff. We also use Maze for usability testing and Notion for documentation. All files are organized and transferred to you at project close.',
  },
  {
    q: 'Do you also handle development after design?',
    a: 'Yes — Bloomstack is a full-stack agency. We can design in Figma and then implement it using React, Next.js, or React Native. Many clients engage us for both design and development.',
  },
  {
    q: 'How much does UI/UX design cost?',
    a: 'A website UI design project (5–10 screens) starts from ₹20,000. A full mobile app UI (20–40 screens with a design system) typically ranges from ₹50,000 to ₹1,20,000. We provide a fixed-price quote after a brief.',
  },
  {
    q: 'Will I own the Figma files?',
    a: 'Yes — all Figma files, components, and assets are handed over to you upon project completion. You retain 100% ownership.',
  },
  {
    q: 'How long does a UI/UX design project take?',
    a: 'A focused landing page or marketing website takes 1–2 weeks. A full mobile app UI design takes 4–8 weeks depending on the number of screens and complexity.',
  },
]

const BASE = 'https://bloomstack.in'
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',           item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Services',       item: `${BASE}/services` },
        { '@type': 'ListItem', position: 3, name: 'UI/UX Design',   item: `${BASE}/services/ui-ux-design` },
      ],
    },
    {
      '@type': 'Service',
      name: 'UI/UX Design',
      description: 'Figma-based UI/UX design, prototyping, and design systems for web and mobile products. Based in Bhubaneswar, India.',
      provider: { '@type': 'Organization', name: 'Bloomstack', url: BASE },
      areaServed: ['IN', 'Bhubaneswar', 'Odisha'],
      serviceType: 'UI/UX Design',
      url: `${BASE}/services/ui-ux-design`,
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
}

export default function UIUXPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div style={{ background: 'var(--dark)', minHeight: '100vh', color: 'var(--text)' }}>

        <nav
          className="sticky top-0 z-50 flex items-center justify-between px-5 sm:px-8 h-[64px]"
          style={{ background: 'var(--nav-bg)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid var(--border)' }}
        >
          <Link href="/" className="no-underline font-archivo font-black text-[15px]" style={{ color: 'var(--text)' }}>
            ← Bloomstack
          </Link>
          <Link
            href="/contact"
            className="no-underline text-xs font-bold px-5 py-[9px] rounded-full"
            style={{ background: '#19b3c6', color: '#fff' }}
          >
            Get a Quote
          </Link>
        </nav>

        <div className="max-w-[900px] mx-auto px-5 sm:px-8 py-16 sm:py-20">

          <div className="mb-16">
            <span
              className="inline-flex text-[11px] font-black tracking-[2.5px] uppercase px-3 py-[5px] rounded-full mb-6"
              style={{ background: 'rgba(25,179,198,0.12)', color: '#19b3c6', border: '1px solid rgba(25,179,198,0.3)' }}
            >
              UI/UX Design
            </span>
            <h1
              className="font-archivo font-black m-0 mb-5 leading-[1.08]"
              style={{ fontSize: 'clamp(32px, 5.5vw, 60px)', letterSpacing: '-0.02em' }}
            >
              UI/UX Design Agency<br />
              <span style={{ color: '#19b3c6' }}>for Startups in India</span>
            </h1>
            <p
              className="m-0 mb-8 leading-[1.72] max-w-[600px]"
              style={{ color: 'var(--text-body)', fontSize: 'clamp(15px, 1.6vw, 17px)' }}
            >
              We design intuitive, beautiful interfaces in Figma — from wireframes through to pixel-perfect production handoff. Every screen is designed with real users, real data, and real conversions in mind.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="no-underline inline-flex items-center gap-2 px-7 py-[13px] rounded-full text-sm font-bold text-white"
                style={{ background: '#19b3c6' }}
              >
                Start Your Design →
              </Link>
              <Link
                href="/work/sj-decors"
                className="no-underline inline-flex items-center gap-2 px-7 py-[13px] rounded-full text-sm font-bold"
                style={{ border: '1px solid var(--border)', color: 'var(--text)' }}
              >
                See Case Study
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="mb-16">
            <h2 className="font-archivo font-black m-0 mb-8" style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', letterSpacing: '-0.02em' }}>
              What We Design
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SERVICES.map(item => (
                <div
                  key={item.title}
                  className="p-6 rounded-[18px]"
                  style={{ background: 'var(--panel)', border: '1px solid var(--border)' }}
                >
                  <h3 className="font-archivo font-bold m-0 mb-2 text-white" style={{ fontSize: '16px' }}>{item.title}</h3>
                  <p className="text-sm m-0 mb-4 leading-[1.65]" style={{ color: 'var(--text-body)' }}>{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map(t => (
                      <span key={t} className="text-[10px] font-bold px-2 py-[4px] rounded-full" style={{ background: 'rgba(25,179,198,0.1)', color: '#19b3c6' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Proof row */}
          <div
            className="mb-14 p-6 rounded-[18px] flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ background: 'rgba(25,179,198,0.07)', border: '1px solid rgba(25,179,198,0.2)' }}
          >
            <div className="flex-1">
              <p className="font-bold text-white m-0 mb-1">See our design work in action</p>
              <p className="text-sm m-0" style={{ color: 'var(--text-body)' }}>
                SJ Decors (interior design studio) and Eazydrivez (self-rental platform) — both designed and built by Bloomstack.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/work/sj-decors" className="no-underline text-sm font-bold px-5 py-[9px] rounded-full" style={{ background: 'var(--elevated)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                SJ Decors →
              </Link>
              <Link href="/work/eazydrivez" className="no-underline text-sm font-bold px-5 py-[9px] rounded-full" style={{ background: 'var(--elevated)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                Eazydrivez →
              </Link>
            </div>
          </div>

          {/* FAQ */}
          <div className="mb-16">
            <h2 className="font-archivo font-black m-0 mb-8" style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', letterSpacing: '-0.02em' }}>
              Frequently Asked Questions
            </h2>
            <div className="flex flex-col gap-4">
              {FAQS.map(({ q, a }) => (
                <div key={q} className="p-6 rounded-[16px]" style={{ background: 'var(--panel)', border: '1px solid var(--border)' }}>
                  <h3 className="font-archivo font-bold m-0 mb-2 text-white" style={{ fontSize: '15px' }}>{q}</h3>
                  <p className="text-sm m-0 leading-[1.7]" style={{ color: 'var(--text-body)' }}>{a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div
            className="p-10 rounded-[24px] text-center"
            style={{
              background: 'linear-gradient(135deg, #0e7490 0%, #164e63 100%)',
              boxShadow: '0 0 60px rgba(25,179,198,0.22)',
            }}
          >
            <h2 className="font-archivo font-black text-white m-0 mb-3" style={{ fontSize: 'clamp(22px, 3vw, 30px)', letterSpacing: '-0.02em' }}>
              Let's design your product
            </h2>
            <p className="text-sm mb-7 m-0" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Share your brief and we'll come back with ideas, timeline, and a fixed quote.
            </p>
            <Link
              href="/contact"
              className="no-underline inline-flex items-center gap-2 px-8 py-[13px] rounded-full text-sm font-bold bg-white hover:scale-105 transition-transform duration-200"
              style={{ color: '#164e63' }}
            >
              Get a Free Quote →
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    </>
  )
}
