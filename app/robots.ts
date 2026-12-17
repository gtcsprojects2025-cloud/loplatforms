// app/robots.ts
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    return {
    rules: {
      userAgent: '*',
      allow: '/',
      // API endpoints are not pages — keep crawlers out of them
      disallow: ['/api/'],
    },
    sitemap: 'https://loplatforms.com/sitemap.xml',
  }
}