import React, { Suspense, lazy } from 'react'
import ModeTabs from './ModeTabs'
import SkillFilter from './SkillFilter'
import ProjectPanel from './ProjectPanel'
import Logbook from './Logbook'
import useGalaxy from '../utils/useGalaxy'

const Galaxy = lazy(() => import('./Galaxy'))

export default function Universe() {
  const { mode } = useGalaxy()

  return (
    <section className='universe__container' id='universe'>
      <div className='universe__controls'>
        <ModeTabs />
        <SkillFilter />
      </div>

      <div className='universe__stage'>
        <div className='universe__view'>
          <div className='universe__layer' hidden={mode !== 'map'}>
            <Suspense fallback={<div className='universe__loading'>Loading the universe...</div>}>
              <Galaxy active={mode === 'map'} />
            </Suspense>
          </div>
          {mode === 'log' && <Logbook />}
        </div>
        <ProjectPanel />
      </div>
    </section>
  )
}
