import React from 'react'
import GalaxyProvider from './context/GalaxyProvider'
import Header from './components/Header'
import Starfield from './components/Starfield'
import Ship from './components/Ship'
import Introduction from './components/Introduction'
import Universe from './components/Universe'
import Stations from './components/Stations'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useReveal from './utils/useReveal'
import useSectionScroll from './utils/useSectionScroll'

export default function App() {
  useReveal()
  useSectionScroll()

  return (
    <GalaxyProvider>
      <Starfield />
      <Ship />
      <Header />
      <main className='main__component'>
        <Introduction />
        <Universe />
        <Stations />
        <Contact />
      </main>
      <Footer />
    </GalaxyProvider>
  )
}
