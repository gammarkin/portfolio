import React from 'react'
import career from '../data/career'

export default function Footer() {
  return (
    <footer className='footer__container'>
      <span>{career.name} · {new Date().getFullYear()}</span>
      <a href={career.github} target='_blank' rel='noopener noreferrer'>Source on GitHub</a>
    </footer>
  )
}
