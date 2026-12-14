import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { cookies } from 'next/headers'
import { Suspense } from 'react'
import { NavProgress } from '@/components/NavProgress'
import { ServiceWorker } from '@/components/ServiceWorker'
import { APP_DESCRIPTION, APP_NAME, APP_SHORT_NAME, THEME_COLOR } from '@/lib/brand'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: { default: APP_NAME, template: `%s · ${APP_NAME}` },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  appleWebApp: { capable: true, title: APP_SHORT_NAME, statusBarStyle: 'default' },
  icons: { icon: '/icons/icon-192.png', apple: '/icons/apple-touch-icon.png' },
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR.light },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR.dark },
  ],
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Theme lives in a cookie (mirrors profile.dark_mode) so the server renders the right theme: no flash.
  const dark = (await cookies()).get('rpr-theme')?.value === 'dark'
  return (
    <html lang="en-NG" className={`${inter.variable}${dark ? ' dark' : ''}`}>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2">
          Skip to content
        </a>
        {children}
        <ServiceWorker />
        <Suspense>
          <NavProgress />
        </Suspense>
      </body>
    </html>
  )
}
