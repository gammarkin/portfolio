import React, { Suspense, lazy } from 'react'
import ModeTabs from './ModeTabs'
import SkillFilter from './SkillFilter'
import ProjectPanel from './ProjectPanel'
import Logbook from './Logbook'
import ScrollCue from './ScrollCue'
import useGalaxy from '../utils/useGalaxy'

const Galaxy = lazy(() => import('./Galaxy'))

export default function Universe() {
  const { mode, picked } = useGalaxy()

  return (
    <section className='universe__container' id='universe'>
      <div className='universe__view'>
        <div className='universe__controls' data-reveal>
          <ModeTabs />
          <SkillFilter />
        </div>

        <div className='universe__layer' hidden={mode !== 'map'}>
          <Suspense fallback={<div className='universe__loading'>Loading the universe...</div>}>
            <Galaxy active={mode === 'map'} />
          </Suspense>
        </div>
        {mode === 'log' && <Logbook />}

        {picked ? (
          <ProjectPanel />
        ) : (
          mode === 'map' && (
            <span className='universe__hint'>
              <span className='universe__hint_plus' aria-hidden='true'>+</span>
              Click a planet to explore
            </span>
          )
        )}
        <ScrollCue href='#experience' label='Missions' />
      </div>
    </section>
  )
}
