'use client'

import { App, AuthProvider } from 'react-admin-base'
import { IntlProvider } from 'react-intl'
import { getSiteConfig } from '@/config/site-config'

export default function ReactAdminApp({ children }) {
  const site = getSiteConfig()
  const endpoint = process.env.NEXT_PUBLIC_API_ENDPOINT || process.env.ENDPOINT || 'https://api.iseser.com'

  return <App id={site.key} endpoint={endpoint} name={site.brandName}>
    <IntlProvider locale={site.lang} messages={{ 'app.name': site.brandName }}>
      <AuthProvider tokenEndpoint='/oauth/token' client_id='2' client_secret='JjPIsb7TNCf7ysEfs0JDhl5XXBgIVh6dMRLMCrb9'>
              {children}
      </AuthProvider>
    </IntlProvider>
  </App>
}
