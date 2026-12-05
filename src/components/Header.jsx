import React, { useState } from 'react'
import career from '../data/career'

const links = [
  { href: '#universe', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className='header__container'>
      <a className='header__developer' href='#top'>
        <span className='header__developer_name'>{career.name}</span>
        <span className='header__developer_position'>{career.role}</span>
      </a>

      <button
        type='button'
        className='header__menu'
        aria-expanded={open}
        aria-controls='header-links'
        aria-label='Menu'
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav id='header-links' className={`header__link_container ${open ? 'header__link_container--open' : ''}`}>
        {links.map(({ href, label }) => (
          <a key={href} className='header__link' href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className='header__link link__contact' href='#contact' onClick={() => setOpen(false)}>
          Contact
        </a>
      </nav>
    </header>
  )
}
