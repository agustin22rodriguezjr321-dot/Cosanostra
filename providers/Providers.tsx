'use client'
import React from 'react'
import ReactQueryProvider from './ReactQueryProvider'
import LenisProvider from './LenisProvider'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <LenisProvider>{children}</LenisProvider>
    </ReactQueryProvider>
  )
}
