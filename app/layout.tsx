import type { Metadata } from 'next'
import './globals.css'
import { METADATA } from '../common/constant/metadata'
import { montserrat, openSans } from '@/common/styles/fonts'
import { LanguageProvider } from '@/common/i18n/LanguageProvider'

export const metadata: Metadata = {
  title: METADATA.title + METADATA.bTitle,
  description: METADATA.description,
  keywords: METADATA.keywords,
  authors: {
    name: METADATA.author,
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${openSans.className} ${openSans.variable} ${montserrat.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
