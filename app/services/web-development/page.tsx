import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Web Development Agency in Bhubaneswar, India | Bloomstack',
  description:
    'Bloomstack is a leading web development agency in Bhubaneswar, Odisha. We build fast, SEO-optimised websites and web apps using Next.js, React, and TypeScript for startups and businesses across India.',
  alternates: { canonical: 'https://bloomstack.in/services/web-development' },
  keywords: [
    'web development agency Bhubaneswar',
    'website development company Odisha',
    'Next.js web development India',
    'React web development agency Bhubaneswar',
    'best web developers India',
    'custom website design Bhubaneswar',
    'affordable web development Odisha',
    'e-commerce website development India',
    'startup website development India',
    'SEO website Bhubaneswar',
  ],
  openGraph: {
    title: 'Web Development Agency in Bhubaneswar, India | Bloomstack',
    description: 'Fast, pixel-perfect websites and web apps built with Next.js and React for startups and businesses in India.',
    url: 'https://bloomstack.in/services/web-development',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
  },
}

const WHAT_WE_BUILD = [
  {
    title: 'Business & Portfolio Websites',
    desc: 'Professional online presence built to convert visitors into leads — fast, mobile-first, and SEO-ready from day one.',
    tags: ['Landing Pages', 'Portfolio Sites', 'Service Websites'],
  },
  {
    title: 'E-Commerce Stores',
    desc: 'Full-featured online stores with product listings, cart, checkout, and payment gateway integration for Indian and global markets.',
    tags: ['Shopping Cart', 'Razorpay / Stripe', 'Inventory Management'],
  },
  {
    title: 'SaaS & Web Applications',
    desc: 'End-to-end web apps from MVP to multi-tenant production — dashboards, admin panels, user flows, and API integrations.',
    tags: ['SaaS Platforms', 'Admin Dashboards', 'API-First Design'],
  },
  {
    title: 'Booking & Marketplace Platforms',
    desc: 'Complex booking systems, service marketplaces, and multi-role platforms that handle real-world operational workflows.',
    tags: ['Real-time Booking', 'Multi-user Roles', 'Payment Flows'],
  },
]

const TECH_STACK = ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Vercel', 'Framer Motion']

const FAQS = [
  {
    q: 'How long does it take to build a website?',
    a: 'A simple marketing or portfolio website takes 2–3 weeks. An e-commerce store or web application typically takes 4–8 weeks depending on complexity. We agree on a timeline upfront before starting.',
  },
  {
    q: 'Do you work with clients outside Bhubaneswar and Odisha?',
    a: 'Yes — we work with clients across India and worldwide. Our communication is fully remote-friendly via video calls, Notion, and Figma. Many of our best projects have been with clients in Mumbai, Delhi, and Bengaluru.',
  },
  {
    q: 'Will my website rank on Google?',
    a: 'Every website we build follows SEO best practices — proper semantic HTML, metadata, Open Graph tags, JSON-LD structured data, fast page load, and mobile-first design. We also integrate Google Analytics and Search Console for you.',
  },
  {
    q: 'What is the cost of building a website?',
    a: 'Pricing depends on scope. A simple landing page starts from ₹15,000. A full business website ranges from ₹30,000–₹80,000. E-commerce stores and web apps are scoped individually. Contact us for a free quote.',
  },
  {
    q: 'Do you offer maintenance after launch?',
    a: 'Yes. We offer monthly maintenance plans that include content updates, security patches, performance monitoring, and priority support.',
  },
]

const BASE = 'https://bloomstack.in'
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',             item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Services',         item: `${BASE}/services` },
        { '@type': 'ListItem', position: 3, name: 'Web Development',  item: `${BASE}/services/web-development` },
      ],
    },
    {
      '@type': 'Service',
      name: 'Web Development',
      description: 'Custom web development services using Next.js, React, and TypeScript for businesses in Bhubaneswar, Odisha and across India.',
      provider: { '@type': 'Organization', name: 'Bloomstack', url: BASE },
      areaServed: ['IN', 'Bhubaneswar', 'Odisha'],
      serviceType: 'Web Development',
      url: `${BASE}/services/web-development`,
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

export default function WebDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div style={{ background: 'var(--dark)', minHeight: '100vh', color: 'var(--text)' }}>

        {/* Mini nav */}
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
            style={{ background: 'var(--purple)', color: '#fff' }}
          >
            Get a Quote
          </Link>
        </nav>

        <div className="max-w-[900px] mx-auto px-5 sm:px-8 py-16 sm:py-20">

          {/* Hero */}
          <div className="mb-16">
            <span
              className="inline-flex text-[11px] font-black tracking-[2.5px] uppercase px-3 py-[5px] rounded-full mb-6"
              style={{ background: 'rgba(108,43,217,0.15)', color: '#B99DFF', border: '1px solid rgba(108,43,217,0.3)' }}
            >
              Web Development
            </span>
            <h1
              className="font-archivo font-black m-0 mb-5 leading-[1.08]"
              style={{ fontSize: 'clamp(32px, 5.5vw, 60px)', letterSpacing: '-0.02em' }}
            >
              Web Development Agency<br />
              <span style={{ color: 'var(--purple-light)' }}>in Bhubaneswar, India</span>
            </h1>
            <p
              className="m-0 mb-8 leading-[1.72] max-w-[600px]"
              style={{ color: 'var(--text-body)', fontSize: 'clamp(15px, 1.6vw, 17px)' }}
            >
              We build fast, scalable, and pixel-perfect websites and web applications using Next.js, React, and TypeScript. Based in Bhubaneswar, Odisha — serving startups and businesses across India and worldwide.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="no-underline inline-flex items-center gap-2 px-7 py-[13px] rounded-full text-sm font-bold text-white"
                style={{ background: 'var(--purple)' }}
              >
                Start Your Project →
              </Link>
              <Link
                href="/work/bookfleet"
                className="no-underline inline-flex items-center gap-2 px-7 py-[13px] rounded-full text-sm font-bold"
                style={{ border: '1px solid var(--border)', color: 'var(--text)' }}
              >
                View Case Studies
              </Link>
            </div>
          </div>

          {/* What we build */}
          <div className="mb-16">
            <h2
              className="font-archivo font-black m-0 mb-8"
              style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', letterSpacing: '-0.02em' }}
            >
              What We Build
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHAT_WE_BUILD.map(item => (
                <div
                  key={item.title}
                  className="p-6 rounded-[18px]"
                  style={{ background: 'var(--panel)', border: '1px solid var(--border)' }}
                >
                  <h3 className="font-archivo font-bold m-0 mb-2 text-white" style={{ fontSize: '16px' }}>{item.title}</h3>
                  <p className="text-sm m-0 mb-4 leading-[1.65]" style={{ color: 'var(--text-body)' }}>{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map(t => (
                      <span key={t} className="text-[10px] font-bold px-2 py-[4px] rounded-full" style={{ background: 'rgba(108,43,217,0.12)', color: '#B99DFF' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech stack */}
          <div className="mb-16">
            <h2 className="font-archivo font-black m-0 mb-6" style={{ fontSize: 'clamp(20px, 2.5vw, 26px)', letterSpacing: '-0.02em' }}>
              Our Tech Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {TECH_STACK.map(t => (
                <span
                  key={t}
                  className="text-sm font-semibold px-4 py-[8px] rounded-full"
                  style={{ background: 'var(--elevated)', border: '1px solid var(--border)', color: 'var(--text-sub)' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Case studies CTA row */}
          <div
            className="mb-16 p-7 rounded-[20px] flex flex-col sm:flex-row items-start sm:items-center gap-5 justify-between"
            style={{ background: 'rgba(108,43,217,0.1)', border: '1px solid rgba(108,43,217,0.25)' }}
          >
            <div>
              <p className="font-archivo font-bold text-white m-0 mb-1" style={{ fontSize: '17px' }}>See our web work in action</p>
              <p className="text-sm m-0" style={{ color: 'var(--text-body)' }}>Real projects. Real results. Bookfleet and Eazydrivez — built by Bloomstack.</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/work/bookfleet" className="no-underline text-sm font-bold px-5 py-[9px] rounded-full" style={{ background: 'var(--elevated)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                Bookfleet →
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
              background: 'linear-gradient(135deg, var(--purple) 0%, #3b0764 100%)',
              boxShadow: '0 0 60px rgba(108,43,217,0.28)',
            }}
          >
            <h2 className="font-archivo font-black text-white m-0 mb-3" style={{ fontSize: 'clamp(22px, 3vw, 30px)', letterSpacing: '-0.02em' }}>
              Let's build your website
            </h2>
            <p className="text-sm mb-7 m-0" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Based in Bhubaneswar, Odisha — working with businesses across India and worldwide.
            </p>
            <Link
              href="/contact"
              className="no-underline inline-flex items-center gap-2 px-8 py-[13px] rounded-full text-sm font-bold bg-white hover:scale-105 transition-transform duration-200"
              style={{ color: '#3b0764' }}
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
