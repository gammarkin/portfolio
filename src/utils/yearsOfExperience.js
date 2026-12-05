import career from '../data/career'

export default function yearsOfExperience(today = new Date()) {
  const { start } = career
  const months = (today.getFullYear() - start.getFullYear()) * 12 + today.getMonth() - start.getMonth()
  return Math.floor(months / 12) + 1
}
