import React from 'react'
import skills from '../data/skills'
import useGalaxy from '../utils/useGalaxy'

export default function SkillFilter() {
  const { skill, setSkill } = useGalaxy()

  return (
    <div className='filter__container'>
      <span className='filter__label'>Constellation</span>
      {[null, ...skills].map((name) => (
        <button
          key={name || 'all'}
          type='button'
          aria-pressed={skill === name}
          className={`filter__skill ${skill === name ? 'filter__skill--active' : ''}`}
          onClick={() => setSkill(name)}
        >
          {name || 'All'}
        </button>
      ))}
    </div>
  )
}
