import { NextResponse } from 'next/server'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { getDocumentSitemapPath } from '@/config/site-config'

export async function GET() {
  const sitemapPath = getDocumentSitemapPath()

  if (!sitemapPath) {
    return new NextResponse('Not Found', { status: 404 })
  }

  const filePath = path.join(process.cwd(), 'public', sitemapPath.replace(/^\//, ''))

  try {
    const xml = await readFile(filePath, 'utf8')

    return new NextResponse(xml, {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600'
      }
    })
  } catch {
    return new NextResponse('Not Found', { status: 404 })
  }
}
