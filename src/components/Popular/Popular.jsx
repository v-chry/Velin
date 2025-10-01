import React from 'react'
import './Popular.css'
import data_product from '../assets/popular-data/data.js'
import Item from '../Item/Item.jsx';

const Popular = () => {
  return (
    <div className='popular'>
      <h1>New in: Popular</h1>
      <div className='popular-item'>
        {data_product.map((item, i)=>{
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
        })}
      </div>
    </div>
  )
}

export default Popular
