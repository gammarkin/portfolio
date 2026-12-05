import React from 'react'
import Station from './Station'
import experience from '../data/experience'
import yearsOfExperience from '../utils/yearsOfExperience'

export default function Stations() {
  return (
    <section className='stations__container' id='experience'>
      <span className='section__tag'>Space stations</span>
      <h2 className='section__title'>{yearsOfExperience()}+ years of missions</h2>
      <p className='section__text'>
        Every company is a station. Missions tell the problem, my part and the result, without private code or client data.
      </p>

      <Timeline />

      {experience.map((station) => (
        <Station key={station.id} station={station} />
      ))}
    </section>
  )
}

function Timeline() {
  const start = Math.min(...experience.map(({ from }) => from))
  const end = new Date().getFullYear() + 1
  const percent = (value) => `${(value / (end - start)) * 100}%`
  const years = Array.from({ length: Math.ceil(end - start) }, (_, i) => Math.ceil(start) + i).filter((year) => year < end)

  const lanes = []
  const bars = experience
    .flatMap((station) => station.roles.map((role) => ({ station, role })))
    .sort((a, b) => a.role.from - b.role.from)
    .map((bar) => {
      const free = lanes.findIndex((laneEnd) => laneEnd <= bar.role.from)
      const lane = free === -1 ? lanes.length : free
      lanes[lane] = bar.role.to
      return { ...bar, lane }
    })

  return (
    <div className='timeline__container' aria-hidden='true'>
      <div className='timeline__track'>
        {bars.map(({ station, role, lane }) => (
          <span
            key={`${station.id}-${role.title}`}
            className='timeline__bar'
            style={{
              left: percent(role.from - start),
              width: percent(role.to - role.from),
              top: `${lane * 2.4}rem`,
              background: station.color,
            }}
            title={`${station.company} · ${role.title}`}
          >
            {station.company}
          </span>
        ))}
        {years.map((year) => (
          <span key={year} className='timeline__year' style={{ left: percent(year - start) }}>{year}</span>
        ))}
      </div>
    </div>
  )
}
