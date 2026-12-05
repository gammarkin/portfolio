import React from 'react'
import yearsOfExperience from '../utils/yearsOfExperience'

export default function About() {
  return (
    <section className='about__container' id='about'>
      <span className='section__tag'>About</span>
      <h2 className='section__title'>Hello, I'm Marcos.</h2>
      <p className='about__me'>
        Full-stack engineer from Brazil, {yearsOfExperience()}+ years in. I like the hard parts between systems: queues, webhooks and third-party APIs.
      </p>
      <p className='about__me'>Spec first, AI agents daily, every diff reviewed. Also into art and sports.</p>
    </section>
  )
}
