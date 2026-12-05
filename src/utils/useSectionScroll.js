import { useEffect } from 'react'

const pages = ['#top', '#universe', '#experience']
const keysDown = ['ArrowDown', 'PageDown', ' ']
const keysUp = ['ArrowUp', 'PageUp']

export default function useSectionScroll() {
  useEffect(() => {
    let locked = false
    let touchStart = null

    const offset = () => document.querySelector('.header__container')?.offsetHeight ?? 0
    const tops = () =>
      pages.map((selector) => document.querySelector(selector).getBoundingClientRect().top + window.scrollY - offset())

    const current = () => {
      const [, map, experience] = tops()
      const y = window.scrollY + 2
      if (y < map) return 0
      if (y < experience) return 1
      return 2
    }

    const target = (direction) => {
      const positions = tops()
      const page = current()
      if (page === 2) {
        const atStart = window.scrollY <= positions[2] + 2
        return direction < 0 && atStart ? positions[1] : null
      }
      if (direction > 0) return positions[page + 1]
      return page > 0 ? positions[page - 1] : null
    }

    const go = (top) => {
      locked = true
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
      setTimeout(() => {
        locked = false
      }, 900)
    }

    const handle = (event, direction) => {
      if (locked) {
        event.preventDefault()
        return
      }
      const top = target(direction)
      if (top === null) return
      event.preventDefault()
      go(top)
    }

    const onWheel = (event) => {
      if (Math.abs(event.deltaY) < 4) return
      handle(event, Math.sign(event.deltaY))
    }

    const onKey = (event) => {
      if (event.target.closest('input, textarea, select, [contenteditable]')) return
      if (keysDown.includes(event.key)) handle(event, 1)
      if (keysUp.includes(event.key)) handle(event, -1)
    }

    const onTouchStart = (event) => {
      touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY }
    }

    const onTouchMove = (event) => {
      if (touchStart === null) {
        if (locked) event.preventDefault()
        return
      }
      const delta = touchStart.y - event.touches[0].clientY
      const sideways = Math.abs(touchStart.x - event.touches[0].clientX)
      if (sideways > Math.abs(delta)) return
      if (Math.abs(delta) < 30) {
        if (current() < 2) event.preventDefault()
        return
      }
      touchStart = null
      handle(event, Math.sign(delta))
    }

    const onTouchEnd = () => {
      touchStart = null
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd)

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [])
}
