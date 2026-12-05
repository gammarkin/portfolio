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
        Every role is a station on the route. Missions tell the problem, my part and the result, without private code or client data.
      </p>

      <ol className='route__container'>
        {experience.map((station) => (
          <li key={station.id} className='route__stop'>
            <div className='route__rail' aria-hidden='true'>
              <span className='route__node' style={{ color: station.color }} />
            </div>
            <Station station={station} />
          </li>
        ))}
      </ol>
    </section>
  )
}
