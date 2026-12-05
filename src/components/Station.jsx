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
          <span className='station__period' style={{ color: station.color }}>{station.period}</span>
          <h3 className='station__name'>{station.name}</h3>
          <span className='station__role'>{station.role}</span>
          <span className='station__summary'>{station.summary}</span>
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
