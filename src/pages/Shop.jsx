import React from 'react'
import Hero from '../components/hero/Hero'
import Popular from '../components/Popular/Popular'
import USP from '../components/USP/USP'
import Limited from '../components/Limited/Limited';

const shop = () => {
  return (
    <div>
      <Hero/>
      <USP/>
      <Popular/>
      <Limited/>
      
    </div>
  )
}

export default shop