import projects from './projects'
import experience from './experience'

const featured = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'Tailwind', 'React Native', 'Vue', 'Angular', 'AWS', 'Docker', 'Three.js']

const aliases = { Node: 'Node.js' }

export const normalize = (tech) => aliases[tech] || tech

export const uses = (item, skill) => !skill || item.tech.map(normalize).includes(skill)

const known = new Set([...projects, ...experience].flatMap((item) => item.tech.map(normalize)))

const skills = featured.filter((skill) => known.has(skill))

export default skills
