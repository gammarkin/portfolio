import React from 'react'
import ScrollCue from './ScrollCue'
import yearsOfExperience from '../utils/yearsOfExperience'

export default function Introduction() {
  return (
    <section className='intro__container' id='top'>
      <span className='intro__tag' data-reveal>Gammarkin · {yearsOfExperience()}+ years shipping software</span>
      <h1 className='intro__message' data-reveal style={{ '--delay': '0.1s' }}>
        Hello, I'm Marcos.
        <span className='intro__highlight'>Solving problems with code and an otherworldly creativity.</span>
      </h1>
      <p className='intro__text' data-reveal style={{ '--delay': '0.2s' }}>
        Full-stack engineer from Brazil. I like the hard parts between systems: queues, webhooks and third-party APIs.
      </p>
      <p className='intro__text' data-reveal style={{ '--delay': '0.3s' }}>Spec first, AI agents daily, every diff reviewed. Also into art and sports.</p>
      <ScrollCue href='#universe' label='Explore' />
    </section>
  )
}
