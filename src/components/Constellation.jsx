import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import projects from '../data/projects'
import { uses } from '../data/skills'

export default function Constellation({ positions, skill }) {
  const lineRef = useRef()
  const lit = skill ? projects.filter((project) => uses(project, skill)) : []

  useFrame(() => {
    if (!lineRef.current) return
    const points = lit.flatMap(({ id }) => {
      const position = positions.current.get(id)
      return position ? [position.x, position.y, position.z] : [0, 0, 0]
    })
    lineRef.current.geometry.setPositions(points)
  })

  if (lit.length < 2) return null

  return (
    <Line
      key={skill}
      ref={lineRef}
      points={lit.map(() => [0, 0, 0])}
      color='#ffd36b'
      lineWidth={1.5}
      transparent
      opacity={0.8}
    />
  )
}
