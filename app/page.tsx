import React from 'react'
import Loader from '../components/Loader/Loader'
import dynamic from 'next/dynamic'

const SceneShell = dynamic(() => import('../components/R3F/SceneShell'), { ssr: false })

export default function Page() {
  return (
    <main className="w-screen h-screen overflow-hidden relative">
      <Loader />
      <section id="hero" className="w-full h-full">
        <SceneShell />
        <div className="absolute inset-0 flex items-end justify-center pb-20 pointer-events-none">
          <button className="bg-transparent text-ivory border border-steel px-6 py-3 rounded-md pointer-events-auto">
            ENTER THE ARCHIVE
          </button>
        </div>
      </section>
    </main>
  )
}
