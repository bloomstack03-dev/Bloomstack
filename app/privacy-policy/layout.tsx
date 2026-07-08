import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Bloomstack',
  description: 'Read Bloomstack\'s privacy policy to understand how we collect, use, and protect your personal information.',
  alternates: { canonical: 'https://bloomstack.in/privacy-policy' },
  robots: { index: false, follow: true },
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
