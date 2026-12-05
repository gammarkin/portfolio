import React from 'react'
import career from '../data/career'
import linkedinIcon from '../assets/images/linkedin.png'
import githubIcon from '../assets/images/github-sign.png'

export default function Contact() {
  return (
    <section className='contact__container' id='contact' data-reveal>
      <span className='contact__msg'>Interested in embarking on this journey?</span>

      <span className='contact__msg'>
        Shoot me a message at{' '}
        <a className='contact__email' href={`mailto:${career.email}`}>
          {career.email}
        </a>
      </span>

      <div className='contact__links'>
        <a href={career.linkedin} target='_blank' rel='noopener noreferrer' aria-label='LinkedIn'>
          <img className='contact__icon' src={linkedinIcon} alt='' />
        </a>
        <a href={career.github} target='_blank' rel='noopener noreferrer' aria-label='GitHub'>
          <img className='contact__icon' src={githubIcon} alt='' />
        </a>
      </div>
    </section>
  )
}
