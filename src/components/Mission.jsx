import React from 'react'

export default function Mission({ mission, dim }) {
  return (
    <article className={`mission__container ${dim ? 'mission__container--dim' : ''}`}>
      <div className='mission__top'>
        <h4 className='mission__title'>{mission.title}</h4>
        {mission.role && <span className='mission__role'>{mission.role}</span>}
      </div>
      {mission.problem && (
        <p className='mission__line'><span className='mission__key'>Problem:</span> {mission.problem}</p>
      )}
      <p className='mission__line'><span className='mission__key'>My part:</span> {mission.part}</p>
      {mission.result && <p className='mission__result'>{mission.result}</p>}
    </article>
  )
}
