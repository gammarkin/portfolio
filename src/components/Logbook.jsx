import React from 'react'
import projects from '../data/projects'
import experience from '../data/experience'
import { uses } from '../data/skills'
import useGalaxy from '../utils/useGalaxy'

const entries = [
  ...projects.map((project) => ({ type: 'planet', key: project.id, year: project.year, item: project })),
  ...experience.flatMap((station) => station.roles.map((role) => ({
    type: 'station',
    key: `${station.id}-${role.title}`,
    year: Math.floor(role.from),
    order: role.from,
    item: station,
    role,
  }))),
]

const years = [...new Set(entries.map(({ year }) => year))].sort((a, b) => b - a)

export default function Logbook() {
  const { skill, pick, picked } = useGalaxy()

  return (
    <ol className='logbook__container'>
      {years.map((year) => (
        <li key={year} className='logbook__year'>
          <span className='logbook__year_label'>{year}</span>
          <ul className='logbook__entries'>
            {entries
              .filter((entry) => entry.year === year)
              .sort((a, b) => (b.order || b.year) - (a.order || a.year))
              .map(({ type, key, item, role }) => (
                <li key={key} className={`logbook__entry ${uses(item, skill) ? '' : 'logbook__entry--dim'}`}>
                  {type === 'planet' ? (
                    <button
                      type='button'
                      className={`logbook__planet ${picked?.id === item.id ? 'logbook__planet--picked' : ''}`}
                      onClick={() => pick(item.id)}
                    >
                      <span className='logbook__dot' style={{ background: item.color }} />
                      <span className='logbook__name'>{item.name}</span>
                      <span className='logbook__meta'>planet · {item.kind}</span>
                    </button>
                  ) : (
                    <a className='logbook__station' href={`#station-${item.id}`}>
                      <span className='logbook__square' style={{ background: item.color }} />
                      <span className='logbook__name'>{item.company}</span>
                      <span className='logbook__meta'>station · {role.title} · {role.period}</span>
                    </a>
                  )}
                </li>
              ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
