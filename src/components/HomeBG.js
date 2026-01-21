import Homestyles from './HomeStyles.css';

import background from '../assets/background.jpg';
import Carousel from './Carousel';

import React from 'react'

const Home1 = () => {
  return (
    <div>
    <div class="background-image" >
    
    <div class = "h1-center">Home Background</div>
    <div class="content">"Do more in this context" Cool quote</div>
    <div className="Gallery"><h1 style={{textAlign: "center", paddingTop: "20px"}}>Gallery</h1></div><Carousel/>
    </div>

    </div>
  )
}

export default Home1