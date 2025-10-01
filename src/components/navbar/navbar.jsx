import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navbar.css';

import logo from '../assets/logo-white.png'
import cart_icon from '../assets/cart-white.png'
import profile_icon from '../assets/profile-logo-white.png'

const Navbar = () => {

  const [menu, setMenu] = useState("shop");
  const location = useLocation();


  return (
    <div className='navbar'>

      <div className='nav-logo'>
        <img src={logo} alt='Velin'/>
      </div>
 
      <ul className='nav-menu'>
        <li onClick={()=>{setMenu("shop")}}>
          <Link to ='/'>Shop</Link>
          {location.pathname === "/" ? <hr/> : <></>}
        </li>
        <li onClick={()=>{setMenu("mens")}}>
          <Link to ='/mens'>Mens</Link>
          {location.pathname === "/mens" ? <hr/> : <></>}
        </li>
        <li onClick={()=>{setMenu("womens")}}>
          <Link to = '/womens'>Womens</Link>
          {location.pathname === "/womens" ? <hr/> : <></>}
        </li>
        <li onClick={()=>{setMenu("marvels")}}>
          <Link to = '/marvel'>Marvels</Link>
          {location.pathname === "/marvel" ? <hr/> : <></>}
        </li>
      </ul>

      <div className='nav-login-cart'>
        {/* <Link to='/login'><button>Login</button></Link> */}
        <Link to='/profile'><img src={profile_icon}></img></Link>
        <Link to='/cart'><img src={cart_icon}></img></Link>
        <div className='nav-cart-count'>0</div>
      </div>

    </div>
  )
}

export default Navbar
