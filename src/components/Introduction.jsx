import React from 'react'
import yearsOfExperience from '../utils/yearsOfExperience'

export default function Introduction() {
  return (
    <section className='intro__container' id='top'>
      <span className='intro__tag'>Gammarkin · {yearsOfExperience()}+ years shipping software</span>
      <h1 className='intro__message'>
        Solving problems with code
        <br />
        and an otherworldly creativity.
      </h1>
      <p className='intro__text'>Full-stack engineer. Integrations, Node.js, TypeScript and applied AI.</p>
    </section>
  )
}
