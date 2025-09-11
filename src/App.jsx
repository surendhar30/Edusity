import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Programs from './components/Programs/Programs'
import Title from './components/Title/Title'
import About from './components/About/About'
import Hero from './components/Hero/Hero'
import Campus from './components/Campus/Campus'
import Testimonials from './components/Testimonials/Testimonials'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import VideoPlayer from './components/VideoPlayer/VideoPlayer'

const App = () => {
  const [playState, setPlayState]=useState(false);
  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className="container">
        <Title subTitle='Our Program' title='What We Offer'/>
         <Programs setPlayState={setPlayState}/> 
         <About setPlayeState={setPlayState}/>
         <Title subTitle='Gallery' title='Campus Photos'/>
         <Campus/>
         <Title subTitle='TESTIMONIALS' title='What  students Says'/>
         <Testimonials/>
         <Title subTitle='Contact us' title='Get In Touch'/>
         <Contact/>
         <Footer/>
      </div>
      <VideoPlayer playState={playState} setPlayeState={setPlayState}/>
    </div>
  )
}
export default App