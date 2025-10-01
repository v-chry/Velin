import React from 'react'
import './hero.css'
import { useNavigate } from 'react-router-dom'

import hero_female from '../assets/hero-women.png'
import hero_male from '../assets/hero-men.png'
// import hand_icon from '../assets/hand_icon.png'
// import arrow_icon from '../assets/arrow.png'
// import hero_imae from '../assets/hero_image.png'

const Hero = () => {

  const navigate = useNavigate();

  return (
    <div className='hero'>
      <div className='hero-left'>
        <img src={hero_female} alt='women'></img>
      </div>
      <div className='hero-right'>
        <img src={hero_male} alt='men'></img>
      </div>
      <div className='hero-title'>
        <h1>This is Velin</h1>
      </div>
      <div className='hero-button'>
        <button className='shop-btn' onClick={() => navigate('/womens')}>SHOP WOMENS</button>
        <button className='shop-btn' onClick={() => navigate('/mens')}>SHOP MENS</button>
      </div>
    </div>
  )
}

export default Hero
