import React from 'react'
import projects from '../data/projects'
import useGalaxy from '../utils/useGalaxy'

const orbits = [...new Set(projects.map((project) => project.orbit))].sort()

export default function Orrery() {
  const { pick, setMode } = useGalaxy()

  const explore = (id) => {
    setMode('map')
    pick(id)
    document.querySelector('#universe').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className='orrery__container'>
      <span className='orrery__sun' aria-hidden='true' />
      {orbits.map((orbit) => {
        const planets = projects.filter((project) => project.orbit === orbit)

        return (
          <div
            key={orbit}
            className='orrery__orbit'
            style={{ '--size': `${46 + orbit * 27}%`, '--duration': `${50 + orbit * 30}s` }}
          >
            {planets.map((project, index) => (
              <div
                key={project.id}
                className='orrery__arm'
                style={{ '--angle': `${(index / planets.length) * 360 + orbit * 57}deg` }}
              >
                <button
                  type='button'
                  className='orrery__planet'
                  style={{ '--color': project.color, '--planet': `${0.7 + project.size * 0.7}rem` }}
                  onClick={() => explore(project.id)}
                >
                  <span className='orrery__upright'>
                    <span className='orrery__name'>{project.name}</span>
                  </span>
                </button>
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}
