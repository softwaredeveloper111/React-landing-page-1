import React from 'react'
import NavIcon from "../assets/nav-icon-removebg-preview.png";

const Lnav = () => {
  let navLinks = ["About Me","Portfolio","Services","Blog"]
  return (
    <div className='left-nav'>
        <img className='nav-icon' src={NavIcon} alt="" />
        {
          navLinks.map(item=><span key={item}>{item}</span>)
        }
    </div>
  )
}

export default Lnav