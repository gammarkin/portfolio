import React from 'react'
import useGalaxy from '../utils/useGalaxy'

const modes = [
  { id: 'map', label: 'Map' },
  { id: 'log', label: "Captain's log" },
]

export default function ModeTabs() {
  const { mode, setMode } = useGalaxy()

  return (
    <div className='tabs__container' role='tablist' aria-label='View'>
      {modes.map(({ id, label }) => (
        <button
          key={id}
          type='button'
          role='tab'
          aria-selected={mode === id}
          className={`tabs__tab ${mode === id ? 'tabs__tab--active' : ''}`}
          onClick={() => setMode(id)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
