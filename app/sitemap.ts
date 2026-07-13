import { MetadataRoute } from 'next'

const BASE = 'https://bloomstack.in'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    /* ── Core ── */
    { url: BASE,                                             lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0  },
    { url: `${BASE}/services`,                               lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9  },
    { url: `${BASE}/contact`,                                lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/about`,                                  lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8  },
    { url: `${BASE}/faq`,                                    lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7  },

    /* ── Service sub-pages (high-intent local SEO) ── */
    { url: `${BASE}/services/web-development`,               lastModified: new Date(), changeFrequency: 'monthly', priority: 0.88 },
    { url: `${BASE}/services/mobile-app-development`,        lastModified: new Date(), changeFrequency: 'monthly', priority: 0.88 },
    { url: `${BASE}/services/ui-ux-design`,                  lastModified: new Date(), changeFrequency: 'monthly', priority: 0.85 },

    /* ── Case study pages ── */
    { url: `${BASE}/work/bookfleet`,                         lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.8  },
    { url: `${BASE}/work/bookfleet-customer-app`,            lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.75 },
    { url: `${BASE}/work/bookfleet-driver-app`,              lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.75 },
    { url: `${BASE}/work/eazydrivez`,                        lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.8  },
    { url: `${BASE}/work/sj-decors`,                         lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.8  },

    /* ── Other pages ── */
    { url: `${BASE}/products`,                               lastModified: new Date(), changeFrequency: 'monthly', priority: 0.75 },
    { url: `${BASE}/offerings`,                              lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7  },
    { url: `${BASE}/privacy-policy`,                         lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.3  },
  ]
}
