import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter, Roboto_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'
import ScrollProgress from '@/components/ScrollProgress'
import { StickyBanner } from '@/components/ui/sticky-banner'
import SmoothScroll from '@/components/SmoothScroll'

const archivo = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-archivo',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-roboto-mono',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

const SITE_URL = 'https://bloomstack.in'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'Bloomstack | Best Web Design & App Development Agency in India',
    template: '%s | Bloomstack',
  },
  description:
    'Bloomstack is one of the best web design and app development agencies in India. We build high-performance websites, mobile apps, and UI/UX designs for startups and businesses. Based in Bhubaneswar, Odisha — serving clients across India and worldwide.',
  keywords: [
    'Bloomstack',
    'best web development agency India',
    'best app development company India',
    'top website development agency India',
    'best web design agency Bhubaneswar',
    'best website and app development agency',
    'web and app development company India',
    'website app development agency India',
    'web development agency India',
    'app development agency India',
    'web design agency Bhubaneswar',
    'website development Odisha',
    'mobile app development India',
    'Next.js web development India',
    'React web development agency',
    'UI UX design agency India',
    'startup website development India',
    'affordable web design India',
    'e-commerce website development India',
    'custom website design India',
  ],
  authors:   [{ name: 'Bloomstack', url: SITE_URL }],
  creator:   'Bloomstack',
  publisher: 'Bloomstack',
  category:  'Technology',
  alternates: { canonical: SITE_URL },

  openGraph: {
    type:     'website',
    url:      SITE_URL,
    siteName: 'Bloomstack',
    title:    'Bloomstack | Best Web Design & App Development Agency in India',
    description:
      'Bloomstack is one of the best web design and app development agencies in India. High-performance websites, mobile apps, and UI/UX design for startups and businesses across India and worldwide.',
    locale: 'en_IN',
    images: [
      {
        url:    '/images/og-image.png',
        width:  1200,
        height: 630,
        alt:    'Bloomstack — Web Design & Development Agency India',
      },
    ],
  },

  twitter: {
    card:        'summary_large_image',
    title:       'Bloomstack | Best Web Design & App Development Agency India',
    description: 'Bloomstack — one of the best web design and app development agencies in India. Stunning websites, e-commerce stores, and mobile apps for businesses worldwide.',
    images:      ['/images/og-image.png'],
    creator:     '@bloomstack',
    site:        '@bloomstack',
  },

  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '256x256' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },

  robots: {
    index:  true,
    follow: true,
    nocache: false,
    googleBot: {
      index:            true,
      follow:           true,
      noimageindex:     false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet':       -1,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    /* ── Organization ── */
    {
      '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
      '@id': `${SITE_URL}/#organization`,
      name: 'Bloomstack',
      alternateName: ['Bloom Stack', 'BloomStack'],
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#logo`,
        url: `${SITE_URL}/images/bloomstack_logo.png`,
        contentUrl: `${SITE_URL}/images/bloomstack_logo.png`,
        width: 512,
        height: 512,
        caption: 'Bloomstack',
      },
      image: `${SITE_URL}/images/og-image.png`,
      description:
        'Bloomstack is one of the best web design and app development agencies in India, based in Bhubaneswar, Odisha. We build stunning websites, mobile apps, e-commerce stores, and UI/UX designs for startups and businesses across India and worldwide.',
      foundingDate: '2021',
      numberOfEmployees: { '@type': 'QuantitativeValue', value: 3 },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Bhubaneswar',
        addressLocality: 'Bhubaneswar',
        addressRegion: 'Odisha',
        postalCode: '751001',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 20.2961,
        longitude: 85.8245,
      },
      areaServed: ['IN', 'US', 'GB', 'AU', 'CA', 'AE'],
      priceRange: '$$',
      email: 'bloomstack03@gmail.com',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          url: `${SITE_URL}/contact`,
          email: 'bloomstack03@gmail.com',
          availableLanguage: ['English', 'Hindi', 'Odia'],
        },
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: `${SITE_URL}/contact`,
          email: 'bloomstack03@gmail.com',
        },
      ],
      sameAs: [
        SITE_URL,
        'https://www.linkedin.com/in/sandeep-nayak-0547461a9',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web Design & Development Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Website Design & Development',
              description: 'Custom websites built with Next.js and React — portfolios, landing pages, business sites, and more.',
              provider: { '@id': `${SITE_URL}/#organization` },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'E-Commerce Store Development',
              description: 'Full-featured online stores with product listings, cart, checkout, and payment gateway integration.',
              provider: { '@id': `${SITE_URL}/#organization` },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Mobile App Development',
              description: 'Cross-platform mobile apps for iOS and Android built with React Native and Flutter.',
              provider: { '@id': `${SITE_URL}/#organization` },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'UI/UX Design',
              description: 'Pixel-perfect UI design in Figma with full developer handoff for web and mobile products.',
              provider: { '@id': `${SITE_URL}/#organization` },
            },
          },
        ],
      },
    },

    /* ── WebSite + SiteLinksSearchBox ── */
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Bloomstack',
      alternateName: 'Bloomstack Web Agency',
      description: 'Web Design & Development Agency — Bhubaneswar, India',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
      /* Sitelinks Searchbox — tells Google a search box can appear in results */
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
      /* hasPart — explicitly lists the key navigable sections */
      hasPart: [
        { '@type': 'WebPage', '@id': `${SITE_URL}/services`,                       name: 'Services',               url: `${SITE_URL}/services` },
        { '@type': 'WebPage', '@id': `${SITE_URL}/services/web-development`,        name: 'Web Development',        url: `${SITE_URL}/services/web-development` },
        { '@type': 'WebPage', '@id': `${SITE_URL}/services/mobile-app-development`, name: 'Mobile App Development', url: `${SITE_URL}/services/mobile-app-development` },
        { '@type': 'WebPage', '@id': `${SITE_URL}/services/ui-ux-design`,           name: 'UI/UX Design',           url: `${SITE_URL}/services/ui-ux-design` },
        { '@type': 'WebPage', '@id': `${SITE_URL}/work/bookfleet`,                  name: 'Bookfleet Case Study',   url: `${SITE_URL}/work/bookfleet` },
        { '@type': 'WebPage', '@id': `${SITE_URL}/work/eazydrivez`,                 name: 'Eazydrivez Case Study',  url: `${SITE_URL}/work/eazydrivez` },
        { '@type': 'WebPage', '@id': `${SITE_URL}/contact`,                         name: 'Contact',                url: `${SITE_URL}/contact` },
        { '@type': 'WebPage', '@id': `${SITE_URL}/faq`,                             name: 'FAQ',                    url: `${SITE_URL}/faq` },
      ],
    },

    /* ── WebPage (Home) ── */
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: 'Bloomstack | Web Design & Development Agency — India',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      description:
        'Bloomstack builds stunning websites, e-commerce stores, portfolios, and mobile apps for businesses across India and worldwide.',
      inLanguage: 'en-IN',
      datePublished: '2021-01-01',
      dateModified: new Date().toISOString().split('T')[0],
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        ],
      },
    },

    /* ── FAQ ── */
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is Bloomstack?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Bloomstack is a web design and development agency based in Bhubaneswar, Odisha, India. We build stunning websites, e-commerce stores, portfolios, and mobile apps for startups and businesses across India and worldwide.',
          },
        },
        {
          '@type': 'Question',
          name: 'What services does Bloomstack offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Bloomstack offers website design & development, e-commerce store development, mobile app development (iOS, Android, React Native, Flutter), UI/UX design, and digital branding services.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does it take to build a website with Bloomstack?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A simple marketing website takes 2–4 weeks. An e-commerce or portfolio site typically takes 3–6 weeks. Larger projects are scoped individually after a discovery call.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I contact Bloomstack?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can contact Bloomstack through our contact page at bloomstack.in/contact or by emailing bloomstack03@gmail.com. We typically respond within 24 hours.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Bloomstack work with startups?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Bloomstack specialises in working with early-stage startups and small businesses — from MVP to full scale. We adapt our process to fit your stage and budget.',
          },
        },
        {
          '@type': 'Question',
          name: 'Will I own the website after Bloomstack builds it?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes — 100%. Upon final payment, all source code, design files, and assets are transferred to you with no licensing restrictions.',
          },
        },
      ],
    },

    /* ── SiteNavigationElement — signals main site sections to Google ── */
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#nav`,
      name: 'Bloomstack Main Navigation',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Services',
          description: 'Web development, mobile app development, and UI/UX design services for businesses in India.',
          url: `${SITE_URL}/services`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Web Development',
          description: 'Custom website and web app development using Next.js and React — based in Bhubaneswar, India.',
          url: `${SITE_URL}/services/web-development`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Mobile App Development',
          description: 'iOS and Android app development using React Native and Flutter — for startups and businesses in India.',
          url: `${SITE_URL}/services/mobile-app-development`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'UI/UX Design',
          description: 'Figma-based UI/UX design, prototyping, and design systems for web and mobile products.',
          url: `${SITE_URL}/services/ui-ux-design`,
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Our Work',
          description: 'Case studies of websites and mobile apps designed and built by Bloomstack.',
          url: `${SITE_URL}/work/bookfleet`,
        },
        {
          '@type': 'ListItem',
          position: 6,
          name: 'Contact',
          description: 'Start your project with Bloomstack. Get a free quote within 24 hours.',
          url: `${SITE_URL}/contact`,
        },
        {
          '@type': 'ListItem',
          position: 7,
          name: 'FAQ',
          description: 'Answers to common questions about Bloomstack\'s web design and development services.',
          url: `${SITE_URL}/faq`,
        },
      ],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Runs before React hydration — sets data-theme from localStorage to avoid flash */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);})()` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${archivo.variable} ${inter.variable} ${robotoMono.variable} ${instrumentSerif.variable} font-inter`}>
        <StickyBanner className="bg-gradient-to-r from-[#7c3aed] to-[#5b21b6]">
          <p className="text-white text-xs sm:text-sm font-medium drop-shadow-md">
            🚀 We&apos;re now accepting new projects for Q3 2026.{' '}
            <a href="/contact" className="underline underline-offset-2 hover:no-underline font-semibold">
              Let&apos;s talk →
            </a>
          </p>
        </StickyBanner>
        <SmoothScroll />
        <ScrollProgress />
        {children}
      </body>
    </html>
  )
}
