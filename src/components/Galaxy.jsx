import React, { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import Stars from './Stars'
import Sun from './Sun'
import Orbit from './Orbit'
import Planet from './Planet'
import Constellation from './Constellation'
import CameraRig from './CameraRig'
import projects from '../data/projects'
import { orbitRadius } from '../utils/orbits'
import usePrefersReducedMotion from '../utils/usePrefersReducedMotion'
import useGalaxy from '../utils/useGalaxy'

const orbits = [...new Set(projects.map((project) => project.orbit))]

export default function Galaxy({ active }) {
  const positions = useRef(new Map())
  const labels = useRef()
  const reducedMotion = usePrefersReducedMotion()
  const galaxy = useGalaxy()

  return (
    <>
      <Canvas
        className='galaxy__canvas'
        camera={{ position: [0, 14, 24], fov: 50 }}
        dpr={[1, 2]}
        frameloop={active ? 'always' : 'never'}
        onPointerMissed={(event) => event.target.tagName === 'CANVAS' && galaxy.pick(null)}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[0, 0, 0]} intensity={300} color='#ffd36b' />
        <directionalLight position={[20, 20, 10]} intensity={1.2} />
        <Stars reducedMotion={reducedMotion} />
        <Sun reducedMotion={reducedMotion} />
        {orbits.map((orbit) => (
          <Orbit key={orbit} radius={orbitRadius(orbit)} />
        ))}
        {projects.map((project) => (
          <Planet
            key={project.id}
            project={project}
            positions={positions}
            reducedMotion={reducedMotion}
            galaxy={galaxy}
            labels={labels}
          />
        ))}
        <Constellation positions={positions} skill={galaxy.skill} />
        <CameraRig positions={positions} picked={galaxy.picked} />
      </Canvas>
      <div ref={labels} className='galaxy__labels' />
    </>
  )
}
