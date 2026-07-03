'use client'
import React from 'react'

export default function WaxSealButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Open navigation"
      className="fixed right-6 bottom-6 w-16 h-16 rounded-full bg-black border border-steel flex items-center justify-center z-40"
    >
      <span className="block w-8 h-8 bg-gold rounded-full" />
    </button>
  )
}
