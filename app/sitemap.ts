import { MetadataRoute } from 'next'
import { getSiteConfig } from '@/config/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteConfig()
  const now = new Date()

  return [
    {
      url: site.domain,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: `${site.domain}/contact/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7
    }
  ]
}
