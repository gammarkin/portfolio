import React from 'react'
import useGalaxy from '../utils/useGalaxy'

export default function ProjectPanel() {
  const { picked, pick } = useGalaxy()

  if (!picked) {
    return (
      <aside className='panel__container panel__container--empty'>
        <span className='panel__kind'>Ready for launch</span>
        <p className='panel__description'>
          Pick a planet to open its project, or choose a technology to light up its constellation.
        </p>
      </aside>
    )
  }

  return (
    <aside className='panel__container' aria-live='polite'>
      <div className='panel__top'>
        <span className='panel__kind' style={{ color: picked.color }}>
          {picked.year} · {picked.kind}
        </span>
        <button type='button' className='panel__close' aria-label='Close project' onClick={() => pick(null)}>
          ×
        </button>
      </div>

      <h2 className='panel__name'>{picked.name}</h2>
      <p className='panel__description'>{picked.description}</p>

      <ul className='panel__tech'>
        {picked.tech.map((tech) => (
          <li key={tech} className='tech__chip'>{tech}</li>
        ))}
      </ul>

      <div className='panel__links'>
        {picked.live && (
          <a className='button button--primary' href={picked.live} target='_blank' rel='noopener noreferrer'>
            Live
          </a>
        )}
        <a className='button' href={picked.code} target='_blank' rel='noopener noreferrer'>
          Code
        </a>
      </div>
    </aside>
  )
}
