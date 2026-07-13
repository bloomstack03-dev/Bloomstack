import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { PROJECTS } from '@/lib/projects'
import Footer from '@/components/Footer'

const BASE = 'https://bloomstack.in'

/* ── Only publicly-indexable real projects ── */
const SLUG_MAP: Record<string, string> = {
  'bookfleet':              'zipto',
  'bookfleet-customer-app': 'customer_app',
  'bookfleet-driver-app':   'rider_app',
  'eazydrivez':             'eazydrivez',
  'sj-decors':              'sjdecors',
}

export function generateStaticParams() {
  return Object.keys(SLUG_MAP).map(slug => ({ slug }))
}

export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const projectKey = SLUG_MAP[params.slug]
  const p = projectKey ? PROJECTS[projectKey] : null
  if (!p) return {}

  return {
    title: `${p.title} Case Study — Bloomstack`,
    description: `${p.tagline} See how Bloomstack designed and built ${p.title} for ${p.client} — a full case study covering the problem, solution, and results.`,
    alternates: { canonical: `${BASE}/work/${params.slug}` },
    keywords: [
      `${p.title.toLowerCase()} website design`,
      `${p.client.toLowerCase()} web development`,
      `Bloomstack case study`,
      `web design ${p.category.toLowerCase()}`,
      'web development agency Bhubaneswar',
      'UI UX design India',
    ],
    openGraph: {
      title: `${p.title} — Case Study | Bloomstack`,
      description: p.tagline,
      url: `${BASE}/work/${params.slug}`,
      images: [{ url: p.image, width: 1200, height: 630, alt: p.title }],
    },
    twitter: {
      title: `${p.title} — Case Study | Bloomstack`,
      description: p.tagline,
    },
  }
}

export default function WorkPage({ params }: { params: { slug: string } }) {
  const projectKey = SLUG_MAP[params.slug]
  const p = projectKey ? PROJECTS[projectKey] : null
  if (!p) notFound()

  const allSlugs = Object.keys(SLUG_MAP)
  const currentIdx = allSlugs.indexOf(params.slug)
  const nextSlug = allSlugs[(currentIdx + 1) % allSlugs.length]
  const nextProject = PROJECTS[SLUG_MAP[nextSlug]]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home',      item: BASE },
          { '@type': 'ListItem', position: 2, name: 'Work',      item: `${BASE}/work` },
          { '@type': 'ListItem', position: 3, name: p.title,     item: `${BASE}/work/${params.slug}` },
        ],
      },
      {
        '@type': 'CreativeWork',
        name: p.title,
        description: p.overview,
        creator: { '@type': 'Organization', name: 'Bloomstack', url: BASE },
        dateCreated: p.year,
        image: p.image.startsWith('http') ? p.image : `${BASE}${p.image}`,
        url: p.websiteUrl ?? `${BASE}/work/${params.slug}`,
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div style={{ background: 'var(--dark)', minHeight: '100vh', color: 'var(--text)' }}>

        {/* ── Mini nav ── */}
        <nav
          className="sticky top-0 z-50 flex items-center justify-between px-5 sm:px-8 h-[64px]"
          style={{ background: 'var(--nav-bg)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid var(--border)' }}
        >
          <Link href="/" className="no-underline flex items-center gap-2">
            <Image src="/images/bloomstack_logo.png" alt="Bloomstack" width={28} height={28} />
            <span className="font-archivo font-black text-[15px]" style={{ color: 'var(--text)' }}>Bloomstack</span>
          </Link>
          <Link
            href="/contact"
            className="no-underline text-xs font-bold px-5 py-[9px] rounded-full"
            style={{ background: 'var(--purple)', color: '#fff' }}
          >
            Start a Project
          </Link>
        </nav>

        {/* ── Hero image ── */}
        <div className="relative w-full overflow-hidden" style={{ height: 'clamp(280px, 45vw, 580px)', background: 'var(--panel)' }}>
          <Image
            src={p.image}
            alt={p.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(24,24,31,0.85) 0%, rgba(24,24,31,0.1) 60%, transparent 100%)' }}
          />
        </div>

        <div className="max-w-[860px] mx-auto px-5 sm:px-8">

          {/* ── Category + year ── */}
          <div className="flex items-center gap-3 mt-10 mb-5">
            <span
              className="text-[11px] font-black tracking-[2.5px] uppercase px-3 py-[5px] rounded-full"
              style={{ background: p.accent + '20', color: p.accent, border: `1px solid ${p.accent}35` }}
            >
              {p.category}
            </span>
            <span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>{p.year}</span>
          </div>

          {/* ── Title + tagline ── */}
          <h1
            className="font-archivo font-black m-0 mb-4 leading-[1.08]"
            style={{ fontSize: 'clamp(32px, 5vw, 56px)', letterSpacing: '-0.02em' }}
          >
            {p.title}
          </h1>
          <p
            className="text-lg m-0 mb-10 leading-[1.6]"
            style={{ color: 'var(--muted)', fontSize: 'clamp(15px, 1.8vw, 18px)' }}
          >
            {p.tagline}
          </p>

          {/* ── Meta row ── */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-[18px] mb-12"
            style={{ background: 'var(--panel)', border: '1px solid var(--border)' }}
          >
            {[
              { label: 'Client',   value: p.client },
              { label: 'Year',     value: p.year },
              { label: 'Our Role', value: p.role },
              { label: 'Category', value: p.category.split(' · ')[0] },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-[10px] font-black tracking-[2px] uppercase m-0 mb-1" style={{ color: 'var(--muted)' }}>{label}</p>
                <p className="text-sm font-semibold m-0 text-white">{value}</p>
              </div>
            ))}
          </div>

          {/* ── Overview ── */}
          <Section title="Overview" accent={p.accent}>
            <p className="m-0 leading-[1.75] text-[15px]" style={{ color: 'var(--text-body)' }}>{p.overview}</p>
          </Section>

          {/* ── Challenge ── */}
          <Section title="The Challenge" accent={p.accent}>
            <p className="m-0 leading-[1.75] text-[15px]" style={{ color: 'var(--text-body)' }}>{p.challenge}</p>
          </Section>

          {/* ── What we delivered ── */}
          <Section title="What We Delivered" accent={p.accent}>
            <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {p.services.map(s => (
                <li key={s} className="flex items-center gap-3 text-[14px] font-medium" style={{ color: 'var(--text-sub)' }}>
                  <span
                    className="w-[6px] h-[6px] rounded-full flex-none"
                    style={{ background: p.accent }}
                  />
                  {s}
                </li>
              ))}
            </ul>
          </Section>

          {/* ── Results ── */}
          <Section title="Results" accent={p.accent}>
            <div className="grid grid-cols-3 gap-4">
              {p.results.map(r => (
                <div
                  key={r.label}
                  className="text-center p-5 rounded-[14px]"
                  style={{ background: 'var(--panel)', border: `1px solid ${p.accent}25` }}
                >
                  <p
                    className="font-archivo font-black m-0 mb-1"
                    style={{ fontSize: 'clamp(24px, 3vw, 36px)', color: p.accent, letterSpacing: '-0.02em' }}
                  >
                    {r.value}
                  </p>
                  <p className="text-xs font-semibold m-0" style={{ color: 'var(--muted)' }}>{r.label}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* ── Live links ── */}
          {(p.websiteUrl || p.appStoreUrl || p.playStoreUrl) && (
            <Section title="Live Project" accent={p.accent}>
              <div className="flex flex-wrap gap-3">
                {p.websiteUrl && (
                  <a
                    href={p.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline inline-flex items-center gap-2 px-5 py-[10px] rounded-full text-sm font-bold transition-all duration-200 hover:scale-105"
                    style={{ background: p.accent, color: '#fff' }}
                  >
                    Visit Website ↗
                  </a>
                )}
                {p.appStoreUrl && (
                  <a
                    href={p.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline inline-flex items-center gap-2 px-5 py-[10px] rounded-full text-sm font-bold border transition-all duration-200 hover:scale-105"
                    style={{ borderColor: p.accent, color: p.accent }}
                  >
                    App Store ↗
                  </a>
                )}
                {p.playStoreUrl && (
                  <a
                    href={p.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline inline-flex items-center gap-2 px-5 py-[10px] rounded-full text-sm font-bold border transition-all duration-200 hover:scale-105"
                    style={{ borderColor: p.accent, color: p.accent }}
                  >
                    Play Store ↗
                  </a>
                )}
              </div>
            </Section>
          )}

          {/* ── Next project ── */}
          <div
            className="mt-16 mb-8 p-8 rounded-[22px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
            style={{ background: 'var(--panel)', border: '1px solid var(--border)' }}
          >
            <div>
              <p className="text-[10px] font-black tracking-[2.5px] uppercase m-0 mb-1" style={{ color: 'var(--muted)' }}>Next Project</p>
              <p className="font-archivo font-bold text-lg m-0 text-white">{nextProject.title}</p>
              <p className="text-sm m-0 mt-1" style={{ color: 'var(--muted)' }}>{nextProject.category}</p>
            </div>
            <Link
              href={`/work/${nextSlug}`}
              className="no-underline flex-none inline-flex items-center gap-2 px-6 py-[11px] rounded-full text-sm font-bold"
              style={{ background: 'var(--elevated)', color: 'var(--text)', border: '1px solid var(--border)' }}
            >
              View Case Study →
            </Link>
          </div>

          {/* ── CTA ── */}
          <div
            className="mt-6 mb-16 p-10 rounded-[24px] text-center"
            style={{
              background: 'linear-gradient(135deg, var(--purple) 0%, #3b0764 100%)',
              boxShadow: '0 0 60px rgba(108,43,217,0.3)',
            }}
          >
            <h2 className="font-archivo font-black text-white m-0 mb-3" style={{ fontSize: 'clamp(22px, 3vw, 32px)', letterSpacing: '-0.02em' }}>
              Ready to build something like this?
            </h2>
            <p className="text-sm mb-7 m-0" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Tell us about your project and we'll send a tailored proposal within 24 hours.
            </p>
            <Link
              href="/contact"
              className="no-underline inline-flex items-center gap-2 px-8 py-[13px] rounded-full text-sm font-bold bg-white transition-all duration-200 hover:scale-105"
              style={{ color: '#3b0764' }}
            >
              Start Your Project →
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    </>
  )
}

function Section({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-5">
        <span className="w-[3px] h-5 rounded-full flex-none" style={{ background: accent }} />
        <h2
          className="font-archivo font-bold m-0"
          style={{ fontSize: 'clamp(17px, 1.8vw, 20px)', letterSpacing: '-0.01em' }}
        >
          {title}
        </h2>
      </div>
      {children}
    </div>
  )
}
