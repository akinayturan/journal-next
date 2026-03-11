import '../assets/style.scss'
import Layout from '@/layout/Layout'
import React from 'react'
import { Poppins } from 'next/font/google'
import { getSiteConfig } from '@/config/site-config'

const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin', 'latin-ext']
})

const site = getSiteConfig()

export const metadata = {
  metadataBase: new URL(site.domain),
  title: site.metadata.title,
  description: site.metadata.description,
  openGraph: {
    title: site.metadata.title,
    description: site.metadata.description,
    url: site.domain,
    siteName: site.brandName,
    locale: site.locale,
    type: 'website'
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
      <link rel='icon' href='/favicon.ico' />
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
