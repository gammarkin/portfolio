import React from 'react'
import GalaxyProvider from './context/GalaxyProvider'
import Header from './components/Header'
import Introduction from './components/Introduction'
import Universe from './components/Universe'
import Stations from './components/Stations'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <GalaxyProvider>
      <Header />
      <main className='main__component'>
        <Introduction />
        <Universe />
        <Stations />
        <About />
        <Contact />
      </main>
      <Footer />
    </GalaxyProvider>
  )
}
