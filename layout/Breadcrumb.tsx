import Link from 'next/link'
import React from 'react'
import { getSiteConfig } from '@/config/site-config'

export function PageHeader(props: { title: string }) {
  const site = getSiteConfig()

  return (
      <section className="inner-banner">
        <div className="container">
          <ul className="list-unstyled thm-breadcrumb">
            <li><Link href="/">{site.labels.home}</Link></li>
            <li className="active">{ props.title }</li>
          </ul>
          <h2 className="inner-banner__title">{ props.title }</h2>
        </div>
      </section>

  )
}
