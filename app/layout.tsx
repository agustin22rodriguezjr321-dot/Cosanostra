import React from 'react'
import Providers from '../providers/Providers'
import './globals.css'

export const metadata = {
  title: 'COSA NOSTRA — Archive',
  description: 'Never given a seat. Built our own table.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-background text-ivory">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
