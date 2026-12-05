import React from 'react'
import Mission from './Mission'
import HubDiagram from './HubDiagram'
import { uses } from '../data/skills'
import useGalaxy from '../utils/useGalaxy'

export default function Station({ station }) {
  const { skill } = useGalaxy()

  return (
    <article className='station__container' id={`station-${station.id}`}>
      <header className='station__header'>
        <div className='station__identity'>
          <span className='station__icon' style={{ background: station.color }} />
          <div>
            <h3 className='station__name'>{station.company}</h3>
            {station.roles.map((role) => (
              <span key={role.title} className='station__role'>{role.title} · {role.period}</span>
            ))}
            <span className='station__summary'>{station.summary}</span>
          </div>
        </div>
        <ul className='station__tech'>
          {station.tech.map((tech) => (
            <li key={tech} className='tech__chip'>{tech}</li>
          ))}
        </ul>
      </header>

      {station.hub && <HubDiagram />}

      <div className='station__missions'>
        {station.missions.map((mission) => (
          <Mission key={mission.title} mission={mission} dim={!uses(mission, skill)} />
        ))}
      </div>
    </article>
  )
}
