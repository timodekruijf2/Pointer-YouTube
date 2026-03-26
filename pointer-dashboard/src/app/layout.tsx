import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Toaster } from 'sonner'
import { Providers } from './providers'
import './globals.css'

// Using Geist as primary font — swap to Inter woff2 when available
const geistSans = localFont({
  src: '../../public/fonts/GeistVF.woff2',
  variable: '--font-inter',
  weight: '100 900',
})

export const metadata: Metadata = {
  title: 'Pointer Dashboard',
  description: 'AI content strategy dashboard for KRO-NCRV Pointer YouTube channel',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl" className={`${geistSans.variable} dark`}>
      <body className="bg-pointer-bg text-pointer-primary antialiased font-sans">
        <Providers>
          {children}
        </Providers>
        <Toaster theme="dark" position="bottom-right" richColors />
      </body>
    </html>
  )
}
