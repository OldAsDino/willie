import "./HeroImgStyles.css";

import React from 'react'
import {Link} from "react-router-dom"
import IntroImg from "../assets/background.jpg"
import Carousel from './Carousel';
const HeroImg = () => {
  return (<div className="hero">
        <div className="mask">
        <img className="into-img"
        src={IntroImg} alt="IntroImg"/>
        
  </div>
        <div className="content">
            <p>Hi, I'm Willie</p>
            <h1>Aspiring Outstanding Individual</h1>
            <div>
                <Link to="/about" className="button-50">About</Link>
                <Link to="/project" className="button-50">Project</Link>
            </div>
            <p>Actively looking for Product Management and Development roles to gain entry into the tech industry. Dual bachelor 
              degree holder from HKU and UC Berkeley. Experience working with the Naval Postgraduate School, Arup Engineering, and a Defense Startup.
             But beyond my career aspirations or technical skills, I aspire to be a problem-solver in the utmost definition of the word. </p>
            </div>
    
    <div className="Gallery"></div><Carousel/>
  <div className="grid-container">
    <div className="grid-item"><img src={IntroImg} alt="IntroImg1"/>
    <div className="card-content">
      <p className="card-eyebrow">Project One</p>
      <h2 className="card-title">Eureka Consulting Group</h2>
      <p className="card-subtitle">Capturing nature in 4K</p>
    </div>
    </div>
    <div className="grid-item"><img src={IntroImg} alt="IntroImg2"/></div>
    <div className="grid-item"><img src={IntroImg} alt="IntroImg3"/></div>
    <div className="grid-item"><img src={IntroImg} alt="IntroImg4"/></div>
    
    </div>  
    </div>

    
  )
}

export default HeroImg
