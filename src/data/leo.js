const stars = [
  { id: 'denebola', project: 'tasks', x: 523, y: 288, side: 'left' },
  { id: 'chertan', project: 'muaylist', x: 393, y: 388, side: 'left' },
  { id: 'zosma', project: 'flex-living', x: 448, y: 471, side: 'right' },
  { id: 'regulus', project: 'luma', x: 98, y: 508, side: 'above' },
  { id: 'al-jabhah', project: 'remove-bg', x: 148, y: 586, side: 'left' },
  { id: 'algieba', project: 'mixed', x: 228, y: 598, side: 'right' },
  { id: 'adhafera', project: 'dicey', x: 256, y: 668, side: 'right' },
  { id: 'ras-elased-borealis', project: 'portfolio-v1', x: 203, y: 768, side: 'right' },
  { id: 'ras-elased-australis', project: 'tryseries', x: 149, y: 756, side: 'left' },
]

export const links = [
  ['denebola', 'zosma'],
  ['denebola', 'chertan'],
  ['zosma', 'chertan'],
  ['chertan', 'regulus'],
  ['regulus', 'al-jabhah'],
  ['al-jabhah', 'algieba'],
  ['algieba', 'adhafera'],
  ['adhafera', 'ras-elased-borealis'],
  ['ras-elased-borealis', 'ras-elased-australis'],
]

export const frame = { x: 60, y: 250, width: 520, height: 560 }

export default stars
