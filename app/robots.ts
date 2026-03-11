import { MetadataRoute } from 'next'
import { getSiteConfig } from '@/config/site-config'

export default function robots(): MetadataRoute.Robots {
  const site = getSiteConfig()

  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },
    sitemap: `${site.domain}/sitemap.xml`,
    host: site.domain
  }
}
