import React, { useLayoutEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const count = 600
const colors = ['#4b0082', '#ffd700', '#6549c0', '#ffffff']

export default function Stars({ reducedMotion }) {
  const meshRef = useRef()

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D()
    const color = new THREE.Color()

    for (let i = 0; i < count; i += 1) {
      const radius = 40 + Math.random() * 60
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      dummy.position.setFromSphericalCoords(radius, phi, theta)
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0)
      dummy.scale.setScalar(0.2 + Math.random() * 0.4)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
      meshRef.current.setColorAt(i, color.set(colors[i % colors.length]))
    }

    meshRef.current.instanceMatrix.needsUpdate = true
    meshRef.current.instanceColor.needsUpdate = true
  }, [])

  useFrame((_, delta) => {
    if (reducedMotion) return
    meshRef.current.rotation.y -= delta * 0.01
    meshRef.current.rotation.x += delta * 0.003
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <tetrahedronGeometry args={[1, 0]} />
      <meshBasicMaterial />
    </instancedMesh>
  )
}
