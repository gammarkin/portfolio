import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { orbitRadius, orbitSpeed, startAngle } from '../utils/orbits'
import { uses } from '../data/skills'

export default function Planet({ project, positions, reducedMotion, galaxy }) {
  const groupRef = useRef()
  const meshRef = useRef()
  const angle = useRef(startAngle(project))
  const [hovered, setHovered] = useState(false)

  const radius = orbitRadius(project.orbit)
  const lit = uses(project, galaxy.skill)
  const picked = galaxy.picked?.id === project.id

  useFrame((_, delta) => {
    if (!reducedMotion && !galaxy.picked) angle.current += delta * orbitSpeed(project.orbit)
    const x = Math.cos(angle.current) * radius
    const z = Math.sin(angle.current) * radius
    groupRef.current.position.set(x, 0, z)
    positions.current.set(project.id, groupRef.current.position)
    if (!reducedMotion) meshRef.current.rotation.y += delta * 0.4
  })

  const onClick = (event) => {
    event.stopPropagation()
    galaxy.pick(project.id)
  }

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        scale={hovered || picked ? 1.15 : 1}
        onClick={onClick}
        onPointerOver={(event) => {
          event.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
      >
        <icosahedronGeometry args={[project.size, 1]} />
        <meshStandardMaterial
          color={project.color}
          flatShading
          transparent
          opacity={lit ? 1 : 0.2}
          emissive={project.color}
          emissiveIntensity={galaxy.skill && lit ? 0.35 : 0}
        />
      </mesh>

      {project.rings && (
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[project.size * 1.7, 0.08, 6, 24]} />
          <meshStandardMaterial color='#65617d' flatShading transparent opacity={lit ? 1 : 0.2} />
        </mesh>
      )}

      <Html position={[0, project.size + 0.9, 0]} center zIndexRange={[10, 0]}>
        <button
          type='button'
          className={`planet__label ${lit ? '' : 'planet__label--dim'} ${picked ? 'planet__label--picked' : ''}`}
          onClick={() => galaxy.pick(project.id)}
        >
          {project.name}
        </button>
      </Html>
    </group>
  )
}
