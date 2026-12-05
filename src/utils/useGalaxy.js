import { useContext } from 'react'
import GalaxyContext from '../context/galaxyContext'

export default function useGalaxy() {
  return useContext(GalaxyContext)
}
