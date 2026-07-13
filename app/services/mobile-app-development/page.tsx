import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Mobile App Development Company in Bhubaneswar, India | Bloomstack',
  description:
    'Bloomstack builds high-performance iOS and Android apps using React Native and Flutter. Mobile app development company based in Bhubaneswar, Odisha — for startups, logistics, booking platforms, and more.',
  alternates: { canonical: 'https://bloomstack.in/services/mobile-app-development' },
  keywords: [
    'mobile app development Bhubaneswar',
    'app development company Odisha',
    'React Native developer India',
    'Flutter developer Bhubaneswar',
    'iOS Android app development India',
    'mobile app development startup India',
    'custom mobile app Odisha',
    'cross-platform app development India',
    'booking app development India',
    'logistics app development Bhubaneswar',
  ],
  openGraph: {
    title: 'Mobile App Development Company in Bhubaneswar | Bloomstack',
    description: 'iOS & Android apps built with React Native and Flutter — fast, polished, and production-ready.',
    url: 'https://bloomstack.in/services/mobile-app-development',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
  },
}

const SERVICES = [
  {
    title: 'iOS & Android Apps',
    desc: 'Native-quality cross-platform apps built with React Native — single codebase, two stores, zero compromise on feel.',
    tags: ['React Native', 'Expo', 'iOS & Android'],
  },
  {
    title: 'Flutter Apps',
    desc: 'High-performance apps with Google\'s Flutter framework — ideal for pixel-perfect custom UIs and complex animations.',
    tags: ['Flutter', 'Dart', 'Material & Cupertino'],
  },
  {
    title: 'Booking & On-Demand Apps',
    desc: 'Real-time booking flows, live tracking, multi-role user systems (customer + driver/partner) and dispatch management.',
    tags: ['Real-time Tracking', 'Push Notifications', 'Maps Integration'],
  },
  {
    title: 'App Store Publishing',
    desc: 'We handle the full App Store and Google Play submission process — screenshots, descriptions, compliance, and review.',
    tags: ['App Store', 'Google Play', 'ASO'],
  },
]

const FAQS = [
  {
    q: 'How long does it take to build a mobile app?',
    a: 'A simple mobile app with basic features takes 6–10 weeks. A complex app with real-time features, maps, payments, and multi-role systems typically takes 12–20 weeks. We scope everything upfront.',
  },
  {
    q: 'Do you publish the app to the App Store and Play Store?',
    a: 'Yes — we handle the full submission process including developer account setup, store listing, screenshots, compliance checks, and the review process for both platforms.',
  },
  {
    q: 'What is the cost of building a mobile app in India?',
    a: 'A simple mobile app starts from ₹60,000. A full-featured app with real-time features, dashboards, and both platforms typically ranges from ₹1,20,000 to ₹3,00,000+. We offer a free estimate after understanding your scope.',
  },
  {
    q: 'Will my app work on both iPhone and Android?',
    a: 'Yes. We primarily use React Native and Flutter — both produce apps that work natively on iOS and Android from a single codebase, reducing cost without compromising on quality.',
  },
  {
    q: 'Can you build both the app and the backend?',
    a: 'Yes — we build the full stack. Mobile front-end, REST or GraphQL API, database, admin dashboard, and cloud deployment on AWS or Vercel are all within our scope.',
  },
]

const BASE = 'https://bloomstack.in'
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',                    item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Services',                item: `${BASE}/services` },
        { '@type': 'ListItem', position: 3, name: 'Mobile App Development',  item: `${BASE}/services/mobile-app-development` },
      ],
    },
    {
      '@type': 'Service',
      name: 'Mobile App Development',
      description: 'Cross-platform iOS and Android app development using React Native and Flutter for startups and businesses in Bhubaneswar, India.',
      provider: { '@type': 'Organization', name: 'Bloomstack', url: BASE },
      areaServed: ['IN', 'Bhubaneswar', 'Odisha'],
      serviceType: 'Mobile App Development',
      url: `${BASE}/services/mobile-app-development`,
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

export default function MobileAppPage() {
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
            style={{ background: '#6C2BD9', color: '#fff' }}
          >
            Get a Quote
          </Link>
        </nav>

        <div className="max-w-[900px] mx-auto px-5 sm:px-8 py-16 sm:py-20">

          <div className="mb-16">
            <span
              className="inline-flex text-[11px] font-black tracking-[2.5px] uppercase px-3 py-[5px] rounded-full mb-6"
              style={{ background: 'rgba(108,43,217,0.15)', color: '#B99DFF', border: '1px solid rgba(108,43,217,0.3)' }}
            >
              Mobile App Development
            </span>
            <h1
              className="font-archivo font-black m-0 mb-5 leading-[1.08]"
              style={{ fontSize: 'clamp(32px, 5.5vw, 60px)', letterSpacing: '-0.02em' }}
            >
              Mobile App Development<br />
              <span style={{ color: '#B99DFF' }}>Company in Bhubaneswar</span>
            </h1>
            <p
              className="m-0 mb-8 leading-[1.72] max-w-[600px]"
              style={{ color: 'var(--text-body)', fontSize: 'clamp(15px, 1.6vw, 17px)' }}
            >
              We build native-quality iOS and Android apps using React Native and Flutter — from MVP to production. Our apps are live on the App Store and Google Play with thousands of real users.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="no-underline inline-flex items-center gap-2 px-7 py-[13px] rounded-full text-sm font-bold text-white"
                style={{ background: '#6C2BD9' }}
              >
                Start Your App →
              </Link>
              <Link
                href="/work/bookfleet-customer-app"
                className="no-underline inline-flex items-center gap-2 px-7 py-[13px] rounded-full text-sm font-bold"
                style={{ border: '1px solid var(--border)', color: 'var(--text)' }}
              >
                See Case Study
              </Link>
            </div>
          </div>

          {/* Social proof: live apps */}
          <div
            className="mb-14 p-6 rounded-[18px] flex flex-col sm:flex-row items-start sm:items-center gap-4"
            style={{ background: 'rgba(108,43,217,0.08)', border: '1px solid rgba(108,43,217,0.2)' }}
          >
            <div className="flex-1">
              <p className="font-bold text-white m-0 mb-1">Live apps built by Bloomstack</p>
              <p className="text-sm m-0" style={{ color: 'var(--text-body)' }}>
                Bookfleet Customer App (4.7★ App Store) and Bookfleet Driver App (4.8★) — both built and published by us.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <Link href="/work/bookfleet-customer-app" className="no-underline text-sm font-bold px-5 py-[9px] rounded-full" style={{ background: 'var(--elevated)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                Customer App →
              </Link>
              <Link href="/work/bookfleet-driver-app" className="no-underline text-sm font-bold px-5 py-[9px] rounded-full" style={{ background: 'var(--elevated)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                Driver App →
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="mb-16">
            <h2 className="font-archivo font-black m-0 mb-8" style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', letterSpacing: '-0.02em' }}>
              What We Build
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
                      <span key={t} className="text-[10px] font-bold px-2 py-[4px] rounded-full" style={{ background: 'rgba(108,43,217,0.12)', color: '#B99DFF' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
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
              background: 'linear-gradient(135deg, #6C2BD9 0%, #3b0764 100%)',
              boxShadow: '0 0 60px rgba(108,43,217,0.28)',
            }}
          >
            <h2 className="font-archivo font-black text-white m-0 mb-3" style={{ fontSize: 'clamp(22px, 3vw, 30px)', letterSpacing: '-0.02em' }}>
              Ready to build your app?
            </h2>
            <p className="text-sm mb-7 m-0" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Tell us about your idea and we'll send a scope and estimate within 24 hours.
            </p>
            <Link
              href="/contact"
              className="no-underline inline-flex items-center gap-2 px-8 py-[13px] rounded-full text-sm font-bold bg-white hover:scale-105 transition-transform duration-200"
              style={{ color: '#3b0764' }}
            >
              Get a Free Estimate →
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    </>
  )
}
