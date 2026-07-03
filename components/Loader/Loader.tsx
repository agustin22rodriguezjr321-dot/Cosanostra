import React from 'react'

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center flex-col">
      <div className="mb-6 text-ivory text-xl tracking-widest">ACCESSING ARCHIVE</div>
      <div className="w-64 h-1 bg-steel rounded overflow-hidden">
        <div className="h-full bg-gold w-1/3 animate-pulse" />
      </div>
      <div className="mt-4 text-sm text-steel">0%</div>
    </div>
  )
}
