import '../assets/style.scss'
import Layout from '@/layout/Layout'
import React from 'react'
import { Poppins } from 'next/font/google'
import { getManifestPath, getSiteConfig, getSiteIcons } from '@/config/site-config'

const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin', 'latin-ext']
})

const site = getSiteConfig()
const logoUrl = site.logo.src
const icons = getSiteIcons()
const manifest = getManifestPath()
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Periodical',
  name: site.displayName,
  alternateName: site.brandName,
  url: site.domain,
  inLanguage: site.locale,
  issn: site.seo.issn,
  publisher: {
    '@type': 'Organization',
    name: site.seo.publisher,
    url: site.domain,
    logo: logoUrl.startsWith('http') ? logoUrl : `${site.domain}${logoUrl}`
  }
}

export const metadata = {
  metadataBase: new URL(site.domain),
  applicationName: site.brandName,
  title: site.metadata.title,
  description: site.metadata.description,
  keywords: site.seo.keywords,
  authors: [
    { name: site.seo.publisher }
  ],
  publisher: site.seo.publisher,
  category: 'Science Journal',
  classification: 'Academic Journal',
  alternates: {
    canonical: site.domain
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  referrer: 'origin-when-cross-origin',
  icons,
  ...(manifest ? { manifest } : {}),
  openGraph: {
    title: site.metadata.title,
    description: site.metadata.description,
    url: site.domain,
    siteName: site.brandName,
    locale: site.locale,
    type: 'website',
    images: [
      {
        url: logoUrl,
        alt: site.logo.alt
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: site.metadata.title,
    description: site.metadata.description,
    images: [logoUrl]
  },
  ...(site.metadata.yandex ? {
    verification: {
      yandex: site.metadata.yandex
    }
  } : {})
}

export default function RootLayout({ children }: {
  children: React.ReactNode
}) {
  return (
    <html lang={site.lang}>
    <head>
      <meta charSet='UTF-8' />
      <meta name='viewport' content='width=device-width, initial-scale=1.0' />
      <meta httpEquiv='X-UA-Compatible' content='ie=edge' />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </head>
    <body className={poppins.className}>
    <div className="page-wrapper">
    <Layout>
      {children}
    </Layout>
    </div>
    </body>
    </html>
  )
}
