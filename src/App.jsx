import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero/Hero'
import Title from './Components/Title/Title'
import About from './Components/Hero/About/About'
import Campus from './Components/Campus/Campus'
import Word from './Components/Words/Word'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import Programs from './Components/Programs/Programs'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <div className='container'>
        <Title subTitle='Programs & Curriculum' title='What You’ll Get With Us' />
        <Programs />
        <About />
        <Title subTitle='Memories in Frames' title='Beauty of Our Campus' />
        <Campus />
        <Title subTitle='Inspiring Journeys' title='Their Words, Their Journey' />
        <Word />
        <Title subTitle='Connect With Us' title='Let’s Connect' />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
