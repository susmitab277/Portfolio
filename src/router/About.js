import React from 'react'
import Navbar from '../components/Navbar'
import Projectimg from '../components/Projectimg'
import Skills from '../components/Skills'
import Footer from './Footer'
const About = () => {
  return (
    <div name = 'about'>
     <Navbar/>
<Projectimg Heading="ABOUT ME" Text="IT professional turned Frontend Developer, passionate about building for the web"/>
     <Skills/>
     <Footer/>
    </div>
  )
}

export default About