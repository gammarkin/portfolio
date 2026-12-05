import React, { useMemo, useState } from 'react'
import GalaxyContext from './galaxyContext'
import projects from '../data/projects'

export default function GalaxyProvider({ children }) {
  const [mode, setMode] = useState('map')
  const [skill, setSkill] = useState(null)
  const [pickedId, setPickedId] = useState(null)

  const value = useMemo(() => ({
    mode,
    setMode,
    skill,
    setSkill,
    picked: projects.find((project) => project.id === pickedId) || null,
    pick: setPickedId,
  }), [mode, skill, pickedId])

  return (
    <GalaxyContext.Provider value={value}>
      {children}
    </GalaxyContext.Provider>
  )
}
