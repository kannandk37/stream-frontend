import React from 'react'
import NEW_RELEASE from '../assets/Pulse_-05.webp'
import TOP_MODEL from '../assets/Nova_-05.webp'
import DESCRIPTION from '../assets/builtforyu_1.webp'

const StaticPage = () => {
  return (
    <div className='container'>
        <div className='header'>header</div>
        <div className='body'>
            <div className='poster1'>
              <img src={NEW_RELEASE} alt="New Release" width='1850px' />
            </div>
            <div className='poster2'>
              <img src={TOP_MODEL} alt="Top Model" width='1850px' />
            </div>
            <div className='poster3'>
              <img src={DESCRIPTION} alt="Description" width='1850px'/>
            </div>
        </div>
        <div className='footer'>footer</div>
    </div>
  )
}

export default StaticPage