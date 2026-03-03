import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Cases from './components/Cases'
import Team from './components/Team'
import About from './components/About'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import FloatingButton from './components/FloatingButton'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Services />
      <Cases />
      <Team />
      <About />
      <FAQ />
      <Footer />
      <FloatingButton />
    </div>
  )
}

export default App
