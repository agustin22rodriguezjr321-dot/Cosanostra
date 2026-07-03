'use client'
import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'

export default function SceneShell() {
  return (
    <div className="w-full h-full">
      <Canvas shadows camera={{ position: [0, 0, 3], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 5]} intensity={1} />
        {/* Placeholder: replace with GLB model with draco and KTX2 textures */}
      </Canvas>
    </div>
  )
}
