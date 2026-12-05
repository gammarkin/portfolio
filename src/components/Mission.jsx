import React from 'react'

export default function Mission({ mission, dim }) {
  return (
    <article className={`mission__container ${dim ? 'mission__container--dim' : ''}`}>
      <h4 className='mission__title'>{mission.title}</h4>
      <p className='mission__text'>{mission.text}</p>
      <ul className='mission__keywords'>
        {mission.keywords.map((keyword) => (
          <li key={keyword} className='mission__keyword'>{keyword}</li>
        ))}
      </ul>
    </article>
  )
}
