import React from 'react'
import Orrery from './Orrery'
import ScrollCue from './ScrollCue'
import projects from '../data/projects'
import yearsOfExperience from '../utils/yearsOfExperience'

export default function Introduction() {
  return (
    <section className='intro__container' id='top'>
      <div className='intro__copy'>
        <h1 className='intro__message' data-reveal style={{ '--delay': '0.1s' }}>
          Hello, I'm Marcos.
          <span className='intro__highlight'>Solving problems with code and an otherworldly creativity.</span>
        </h1>
        <p className='intro__text' data-reveal style={{ '--delay': '0.2s' }}>
          Full-stack engineer from Brazil, {yearsOfExperience()}+ years shipping software. I like the hard parts between systems: queues, webhooks and third-party APIs.
        </p>
        <p className='intro__text' data-reveal style={{ '--delay': '0.3s' }}>
          This is my system: {projects.length} projects in orbit. Pick a planet to land on it.
        </p>
        <div className='intro__actions' data-reveal style={{ '--delay': '0.4s' }}>
          <a className='button button--primary' href='#universe'>Explore the map</a>
          <a className='button' href='#contact'>Get in touch</a>
        </div>
      </div>
      <Orrery />
      <ScrollCue href='#universe' label='Explore' />
    </section>
  )
}
