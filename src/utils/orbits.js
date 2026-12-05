import projects from '../data/projects'

export const orbitRadius = (orbit) => 6 + orbit * 4.5

export const orbitSpeed = (orbit) => 0.12 / (orbit + 1)

export const startAngle = (project) => {
  const neighbours = projects.filter(({ orbit }) => orbit === project.orbit)
  const index = neighbours.findIndex(({ id }) => id === project.id)
  return (index / neighbours.length) * Math.PI * 2 + project.orbit
}
