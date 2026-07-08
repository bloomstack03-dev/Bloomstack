import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Bloomstack — Start Your Project',
  description:
    'Get in touch with Bloomstack. Tell us about your project and we\'ll send a tailored proposal within 24 hours. Based in Bhubaneswar, India — working with clients worldwide.',
  alternates: { canonical: 'https://bloomstack.in/contact' },
  keywords: [
    'contact Bloomstack',
    'hire web developer India',
    'website development quote India',
    'Bloomstack contact',
    'start a web project India',
    'get a free website quote',
    'web agency Bhubaneswar contact',
  ],
  openGraph: {
    title: 'Contact Bloomstack — Start Your Project',
    description:
      'Get in touch with Bloomstack. Tell us about your project and we\'ll send a tailored proposal within 24 hours.',
    url: 'https://bloomstack.in/contact',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    title: 'Contact Bloomstack — Start Your Project',
    description: 'Get in touch with Bloomstack. Tell us about your project and we\'ll send a tailored proposal within 24 hours.',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home',    item: 'https://bloomstack.in' },
              { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://bloomstack.in/contact' },
            ],
          }),
        }}
      />
      {children}
    </>
  )
}
