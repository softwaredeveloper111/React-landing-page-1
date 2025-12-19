import React from 'react'

const Card = ({cardNo,title}) => {
  return (
    <div>
       <span className='cardn'>+ <span className='cardnumber'>{cardNo}</span></span>
       <p className='cardtitle'>{title}</p>
       
    </div>
  )
}

export default Card