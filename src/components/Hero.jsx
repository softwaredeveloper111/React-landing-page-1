import React from 'react'
import Sidebar from './Sidebar'
import RightHero from './RIghtHero'



const Hero = () => {
  RightHero
  return (
    <div className='hero'>
      <Sidebar/>
     <RightHero/>
    </div>
  )
}

export default Hero