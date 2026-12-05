import React from 'react'
import Station from './Station'
import experience from '../data/experience'
import yearsOfExperience from '../utils/yearsOfExperience'

export default function Stations() {
  return (
    <section className='stations__container' id='experience'>
      <span className='section__tag' data-reveal>Space stations</span>
      <h2 className='section__title' data-reveal style={{ '--delay': '0.1s' }}>{yearsOfExperience()}+ years of missions</h2>

      <ol className='route__container'>
        {experience.map((station) => (
          <li key={station.id} className='route__stop' data-reveal='station'>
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
