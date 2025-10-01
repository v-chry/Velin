import React from 'react'
import './Limited.css'

import Limited_women from '../assets/limited-women.png'
import Limited_men from '../assets/limited-men.png'

// https://www.lyst.co.uk/shop/river-island-coats/gray/

const Limited = () => {
  return (
    <div className='limited'>
        <div className='left-side'>
            <h2>Exclusively Yours</h2>
            <h1>Limited Edition</h1>
            <button>Check Out</button>
        </div>
        <div className='right-side'>
            <img src={Limited_women} alt='Limited'/>
        </div>
    </div>
  )
}

export default Limited
