import React, { useEffect, useRef } from 'react'

const colors = ['#6549c0', '#ffd700', '#8c7be0', '#ffffff']

const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

const draw = (canvas) => {
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  const width = window.innerWidth
  const height = window.innerHeight
  canvas.width = width * ratio
  canvas.height = height * ratio
  const context = canvas.getContext('2d')
  context.scale(ratio, ratio)
  context.clearRect(0, 0, width, height)

  const random = seeded(42)
  const count = Math.round((width * height) / 5000)

  for (let i = 0; i < count; i += 1) {
    const x = random() * width
    const y = random() * height
    context.fillStyle = colors[i % colors.length]
    context.globalAlpha = 0.35 + random() * 0.5

    if (i % 4 === 0) {
      const size = 2 + random() * 4
      const angle = random() * Math.PI * 2
      context.beginPath()
      for (let corner = 0; corner < 3; corner += 1) {
        const turn = angle + (corner * Math.PI * 2) / 3
        context.lineTo(x + Math.cos(turn) * size, y + Math.sin(turn) * size)
      }
      context.closePath()
      context.fill()
    } else {
      context.beginPath()
      context.arc(x, y, 0.4 + random() * 0.9, 0, Math.PI * 2)
      context.fill()
    }
  }
}

export default function Starfield() {
  const canvasRef = useRef()

  useEffect(() => {
    let timer
    const redraw = () => {
      clearTimeout(timer)
      timer = setTimeout(() => draw(canvasRef.current), 150)
    }

    draw(canvasRef.current)
    window.addEventListener('resize', redraw)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', redraw)
    }
  }, [])

  return <canvas ref={canvasRef} className='starfield__canvas' aria-hidden='true' />
}
