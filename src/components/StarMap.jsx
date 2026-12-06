import React from 'react'
import projects from '../data/projects'
import stars, { links, frame } from '../data/leo'
import useGalaxy from '../utils/useGalaxy'

const byId = Object.fromEntries(stars.map((star) => [star.id, star]))

const place = (star) => ({
  left: `${((star.x - frame.x) / frame.width) * 100}%`,
  top: `${((star.y - frame.y) / frame.height) * 100}%`,
})

export default function StarMap() {
  const { pick, setMode } = useGalaxy()

  const explore = (id) => {
    setMode('map')
    pick(id)
    document.querySelector('#universe').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className='starmap__container' style={{ aspectRatio: `${frame.width} / ${frame.height}` }}>
      <svg
        className='starmap__lines'
        viewBox={`${frame.x} ${frame.y} ${frame.width} ${frame.height}`}
        aria-hidden='true'
      >
        {links.map(([from, to], index) => (
          <line
            key={`${from}-${to}`}
            className='starmap__line'
            x1={byId[from].x}
            y1={byId[from].y}
            x2={byId[to].x}
            y2={byId[to].y}
            pathLength='1'
            style={{ '--index': index }}
          />
        ))}
      </svg>

      {stars.map((star, index) => {
        const project = projects.find(({ id }) => id === star.project)

        return (
          <button
            key={star.id}
            type='button'
            className={`starmap__star starmap__star--${star.side}`}
            style={{ ...place(star), '--color': project.color, '--size': project.size, '--index': index }}
            onClick={() => explore(project.id)}
          >
            <svg className='starmap__flare' viewBox='-10 -10 20 20' aria-hidden='true'>
              <path d='M0 -10 L0.9 -0.9 L10 0 L0.9 0.9 L0 10 L-0.9 0.9 L-10 0 L-0.9 -0.9 Z' />
            </svg>
            <span className='starmap__name'>{project.name}</span>
          </button>
        )
      })}
    </div>
  )
}
