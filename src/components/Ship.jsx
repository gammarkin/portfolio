import React, { useEffect, useRef, useState } from 'react'

const stops = [
  ['#top', 'Home'],
  ['#universe', 'Map'],
  ['#experience', 'Missions'],
  ['#contact', 'Contact'],
]

const puffs = [-1.6, -0.9, -0.3, 0.3, 0.9, 1.6]

export default function Ship() {
  const shipRef = useRef()
  const [next, setNext] = useState(1)
  const [launching, setLaunching] = useState(false)
  const [flights, setFlights] = useState(0)

  useEffect(() => {
    let frame = null

    const update = () => {
      frame = null
      const passed = stops.filter(([selector]) => document.querySelector(selector).getBoundingClientRect().top <= window.innerHeight * 0.4)
      const current = Math.max(passed.length - 1, 0)
      setNext(current + 1 >= stops.length ? 0 : current + 1)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const up = next === 0
  const label = up ? 'Back to top' : stops[next][1]

  const fly = () => {
    setLaunching(true)
    setTimeout(() => {
      document.querySelector(stops[next][0]).scrollIntoView({ behavior: 'smooth' })
      setLaunching(false)
      setFlights((count) => count + 1)
    }, 450)
  }

  return (
    <button
      ref={shipRef}
      type='button'
      className={`ship__container ${launching ? 'ship__container--launching' : ''} ${up ? 'ship__container--up' : ''}`}
      onClick={fly}
      aria-label={`Fly to ${label}`}
    >
      <span key={flights} className='ship__pad' aria-hidden='true'>
        {puffs.map((offset) => (
          <span key={offset} className='ship__puff' style={{ '--offset': offset }} />
        ))}
        <svg className='ship__craft' viewBox='0 0 24 40'>
          <path className='ship__flame' d='M9 29 Q12 42 15 29 Z' />
          <path className='ship__fin' d='M8 21 L3 31 L8.5 28.5 Z' />
          <path className='ship__fin' d='M16 21 L21 31 L15.5 28.5 Z' />
          <path className='ship__hull' d='M12 2 C17 7 17.5 18 16 29 L8 29 C6.5 18 7 7 12 2 Z' />
          <circle className='ship__window' cx='12' cy='13' r='2.6' />
        </svg>
      </span>
      <span className='ship__label'>
        {label}
        <svg className='ship__chevron' viewBox='0 0 12 8' aria-hidden='true'>
          <path d='M1 1.5 L6 6.5 L11 1.5' />
        </svg>
      </span>
    </button>
  )
}
