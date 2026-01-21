import React, { useRef } from 'react'; // Added useRef import
import "./AboutContentStyles.css";
import { Parallax, ParallaxLayer, IParallax } from '@react-spring/parallax';
import React2 from "../assets/dante-portrait.jpg";

const AboutContent = () => {
  // 1. Create the ref properly
  const parallax = useRef(null);

  return (
    
    <div style={{ width: '100%', height: '100%', background: '#253237' }}>    
      {/* 2. Link the ref here and set your total page count */}
      <Parallax ref={parallax} pages={3}> 
        
        {/* BACKGROUNDS: One for each page */}
        <ParallaxLayer offset={0} speed={0} style={{ backgroundColor: 'white' }} />
        <ParallaxLayer offset={1} speed={0} style={{ backgroundColor: 'white' }} />
        <ParallaxLayer offset={2} speed={0} style={{ backgroundColor: 'white' }} /> 

        {/* CONTENT PAGE 1 */}
        <ParallaxLayer offset={0} speed={1.1} factor={.5}>
          <h1 className="h1" style={{ color: 'black', marginLeft: '0%', marginTop: '10%' }}>
            About Me: Willie Kang
          </h1>
          <img 
            src={'https://i.pinimg.com/originals/60/8f/89/608f890f2298eb6fdcc1afaf84d93f8d.jpg'} 
            style={{ width: '10%', marginLeft: '10%', marginTop: '10%' }} 
            alt="Profile icon"
            
          />
        </ParallaxLayer>
        <ParallaxLayer offset={0.15} speed={0.8} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p className="p" style={{ color: 'black', width: '50%', marginLeft: '35%', marginTop: '20%', fontSize: '3.2rem' }}>
            Hello! My name is Willie Kang, current student with a strong interest in technology and product development. I'm pursuing a dual degree in Social Policy and Operations Research from The 
            University of Hong Kong and University of California, Berkeley. I am currently looking for involved roles in emerging Startups working on
            innovative technologies.
          </p>
        </ParallaxLayer>
        {/* CONTENT PAGE 2 */}
        {/* offset={1.3} means it appears 30% into the second page */}
        <ParallaxLayer offset={1} speed={1.6} style={{ display: 'block', alignItems: 'center', justifyContent: 'center' }}>
          <img src={React2} style={{ width: '25%', marginLeft: '70%' }} alt="Dante Portrait" />
        </ParallaxLayer>
         <ParallaxLayer offset={1} speed={1.6} style={{ display: 'flex', }}>
          <p className="p" style={{ color: 'black', width: '50%', marginLeft: '5%', marginTop: '0%', fontSize: '2.2rem' }}>
              This website is my attempt at creating an "online diary" of my experiences and endeavors. It's been interesting discovering the importance
              of Design saviness when coding, with elements like Typography or Space Theory which brings more connections to video-editing than I would like to see.
              I'm trying to incorporate new ideas while I go along things like an Infinite Carousel or a Parallax Site.
          </p>
        </ParallaxLayer>
        

        <ParallaxLayer offset={2} speed={0} >
           <div className="image-container">
            <img src={React2} alt="Image 1" />
            <img src={React2} alt="Image 2" />
            <img src={React2} alt="Image 3" />
          </div>``
        </ParallaxLayer>
      </Parallax>
    </div>
  );
}

export default AboutContent;