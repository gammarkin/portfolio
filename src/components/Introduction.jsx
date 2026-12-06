import React from 'react'
import StarMap from './StarMap'
import projects from '../data/projects'
import yearsOfExperience from '../utils/yearsOfExperience'

export default function Introduction() {
  return (
    <section className='intro__container' id='top'>
      <div className='intro__copy'>
        <h1 className='intro__message' style={{ '--delay': '0.1s' }}>
          Hello, I'm Marcos.
          <span className='intro__highlight'>Solving problems with code and an otherworldly creativity.</span>
        </h1>
        <p className='intro__text' style={{ '--delay': '0.2s' }}>
          Full-stack engineer from Brazil, {yearsOfExperience()}+ years shipping software. Most of my work lives between systems: integrations, queues, webhooks and third-party APIs.
        </p>
        <p className='intro__text' style={{ '--delay': '0.3s' }}>
          {projects.length} projects, mapped as stars. Pick one to land on its planet.
        </p>
        <div className='intro__actions' style={{ '--delay': '0.4s' }}>
          <a className='button button--primary' href='#universe'>Explore the map</a>
          <a className='button' href='#contact'>Get in touch</a>
        </div>
      </div>
      <StarMap />
    </section>
  )
}
