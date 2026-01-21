import React from 'react'
import Navbar from '../components/Navbar';
import HeroImg2 from '../components/HeroImg2';
import Footer from '../components/Footer';
import AboutContent from '../components/AboutContent';
import {Parallax, ParallaxLayer} from '@react-spring/parallax';
import React1 from "../assets/20160807_105924.jpg"
import React2 from "../assets/dante-portrait.jpg"

const About = () => {
  return (
    <div>
      <Navbar />
        <AboutContent />
    </div>
  )
}

export default About
