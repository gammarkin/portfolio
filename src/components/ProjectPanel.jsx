import React from 'react'
import useGalaxy from '../utils/useGalaxy'

export default function ProjectPanel() {
  const { picked, pick } = useGalaxy()

  return (
    <aside className='panel__container' aria-live='polite' style={{ '--planet': picked.color }}>
      <span className='panel__planet' aria-hidden='true' />
      <button type='button' className='panel__back' onClick={() => pick(null)}>
        ← Orbit
      </button>

      <div className='panel__body'>
        <span className='panel__kind'>{picked.year} · {picked.kind}</span>
        <h2 className='panel__name'>{picked.name}</h2>
        <p className='panel__description'>{picked.description}</p>

        <span className='panel__skills'>Skills</span>
        <ul className='panel__tech'>
          {picked.tech.map((tech) => (
            <li key={tech} className='tech__chip'>{tech}</li>
          ))}
        </ul>

        <div className='panel__links'>
          {picked.live && (
            <a className='button button--primary' href={picked.live} target='_blank' rel='noopener noreferrer'>
              Live ↗
            </a>
          )}
          <a className='button' href={picked.code} target='_blank' rel='noopener noreferrer'>
            Code ↗
          </a>
        </div>
      </div>
    </aside>
  )
}
