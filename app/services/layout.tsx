import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services — Web Design, Development & Mobile Apps | Bloomstack',
  description:
    'Bloomstack offers web design, website development, e-commerce stores, mobile app development, UI/UX design, and branding services for startups and businesses across India.',
  alternates: { canonical: 'https://bloomstack.in/services' },
  keywords: [
    'Bloomstack services',
    'website design services India',
    'web development services Bhubaneswar',
    'e-commerce development India',
    'mobile app development services',
    'UI UX design India',
    'Bloomstack web agency',
  ],
  openGraph: {
    title: 'Services | Bloomstack — Web Design & Development',
    description:
      'Web design, e-commerce, mobile apps, and UI/UX design — everything your business needs under one roof at Bloomstack.',
    url: 'https://bloomstack.in/services',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    title: 'Services | Bloomstack — Web Design & Development',
    description: 'Web design, e-commerce, mobile apps, and UI/UX design — everything your business needs under one roof at Bloomstack.',
  },
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home',     item: 'https://bloomstack.in' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://bloomstack.in/services' },
            ],
          }),
        }}
      />
      {children}
    </>
  )
}
