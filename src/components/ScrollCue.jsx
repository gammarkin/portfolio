import React from 'react'

const planets = ['#ffd36b', '#70c7c0', '#fd3a4a']

export default function ScrollCue({ href, label }) {
  return (
    <a className='cue__container' href={href}>
      <span className='cue__label'>{label}</span>
      <span className='cue__track' aria-hidden='true'>
        {planets.map((color, index) => (
          <span key={color} className='cue__planet' style={{ '--color': color, '--delay': `${index * 0.6}s` }} />
        ))}
      </span>
    </a>
  )
}
