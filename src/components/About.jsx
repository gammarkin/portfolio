import React from 'react'
import yearsOfExperience from '../utils/yearsOfExperience'

export default function About() {
  return (
    <section className='about__container' id='about'>
      <span className='section__tag'>About</span>
      <h2 className='section__title'>Hello, I'm Marcos.</h2>
      <p className='about__me'>
        I'm a full-stack software engineer from Brazil with {yearsOfExperience()}+ years of experience. I like the hard parts in between
        systems: queues, webhooks, third-party APIs and the business rules nobody wrote down.
      </p>
      <p className='about__me'>
        I work with AI agents every day, writing the spec before the code and reviewing every diff. Outside the editor, I'm passionate
        about technology, art and sports.
      </p>
    </section>
  )
}
