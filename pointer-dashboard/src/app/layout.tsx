import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Toaster } from 'sonner'
import { Providers } from './providers'
import './globals.css'

const geistSans = localFont({
  src: '../../public/fonts/GeistVF.woff2',
  variable: '--font-geist-sans',
  weight: '100 900',
})

const geistMono = localFont({
  src: '../../public/fonts/GeistMonoVF.woff2',
  variable: '--font-geist-mono',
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
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="bg-p-bg text-p-primary antialiased">
        <Providers>
          {children}
        </Providers>
        <Toaster theme="dark" position="bottom-right" richColors />
      </body>
    </html>
  )
}
