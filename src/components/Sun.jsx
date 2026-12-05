import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Sun({ reducedMotion }) {
  const meshRef = useRef()

  useFrame((_, delta) => {
    if (!reducedMotion) meshRef.current.rotation.y += delta * 0.15
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2.4, 1]} />
      <meshStandardMaterial color='#ffb84a' emissive='#ff9d2e' emissiveIntensity={0.8} flatShading />
    </mesh>
  )
}
