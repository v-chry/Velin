import React from 'react'
import './Footer.css'
import logo from '../assets/logo-white.png'

import instagram_icon from '../assets/instagram.png';
import pinterest_icon from '../assets/pinterest.png';
import whatsapp_icon from '../assets/whatsapp.png';

const Footer = () => {
  return (
    <div className='footer'>
        <div className='logo'>
            <img src={logo}/>
        </div>
        <div className='footer-content'>
            <div className='link'>
                <ul className='footer-link'>
                    <li>Company</li>
                    <li>Product</li>
                    <li>Offices</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
            </div>
            <div className='email'>
                <h3>KEEP UP TO DATE</h3>
                <div>
                    <input type='email' placeholder='Enter your email address'/>
                    <button>Subscribe</button>
                </div>
            </div>
        </div>
        <div className='footer-socal-icon'>
            <div className='footer-icon-container'>
                <img src={instagram_icon} alt='instagram icon'/>
            </div>
            <div className='footer-icon-container'>
                <img src={pinterest_icon} alt='pinterest icon'/>
            </div>
            <div className='footer-icon-container'>
                <img src={whatsapp_icon} alt='whatsapp icon'/>
            </div>
        </div>
        <div className='footer-copyright'>
            <hr/>
            <p>copyright @ 2025 - All Right Reserved</p>
        </div>
    </div>
  )
}

export default Footer
