import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from '@/components/Providers'
import { Nav } from '@/components/Nav'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://agentic-1f81e127.vercel.app'),
  title: {
    default: 'Agentic – AI Agent Marketplace',
    template: '%s · Agentic'
  },
  description: 'Discover, compare, and buy AI agents for every task worldwide.',
  openGraph: {
    title: 'Agentic – AI Agent Marketplace',
    description: 'Discover, compare, and buy AI agents for every task worldwide.',
    url: 'https://agentic-1f81e127.vercel.app',
    siteName: 'Agentic',
    locale: 'en_US',
    type: 'website'
  },
  twitter: { card: 'summary_large_image', creator: '@agentic' }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <Providers>
          <Nav />
          <main className="container py-8">{children}</main>
        </Providers>
      </body>
    </html>
  )
}
