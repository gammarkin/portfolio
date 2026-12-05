import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const overview = new THREE.Vector3(0, 14, 24)
const origin = new THREE.Vector3(0, 0, 0)

export default function CameraRig({ positions, picked }) {
  const target = useRef(new THREE.Vector3())
  const look = useRef(new THREE.Vector3())

  useFrame(({ camera }, delta) => {
    const planet = picked && positions.current.get(picked.id)

    if (planet) {
      target.current.set(planet.x * 1.25, 3 + picked.size * 2, planet.z * 1.25 + 6)
      look.current.lerp(planet, 1 - Math.exp(-delta * 4))
    } else {
      target.current.copy(overview).multiplyScalar(Math.max(1, 1.3 / camera.aspect))
      look.current.lerp(origin, 1 - Math.exp(-delta * 4))
    }

    camera.position.lerp(target.current, 1 - Math.exp(-delta * 2.5))
    camera.lookAt(look.current)
  })

  return null
}
