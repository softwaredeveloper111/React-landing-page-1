import React from 'react'
import Card from './Card'
import TitleHero from './TitleHero'
import Footer from './Footer'
import imgSrc from "../assets/man.png";

const RIghtHero = () => {
 

  return (
    <div className='right-hero'>
          <div className="top-section">
              <Card cardNo={200} title = "Project Completed"/>
              <Card cardNo={50} title="Startup raised"/>
          </div>
          
         <TitleHero/>

         <img className='hero-man' src={imgSrc} alt="" />

         <Footer/>

    </div>
  )
}

export default RIghtHero