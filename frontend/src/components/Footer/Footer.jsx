import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
<<<<<<< HEAD
import { useNavigate } from 'react-router-dom'
const Footer = () => {
  const navigate = useNavigate();
=======
const Footer = () => {
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
<img src={assets.logo} alt="Foodie logo"/>
<p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellendus sed nesciunt sapiente dolores. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cumque ullam optio facere, a cupiditate libero reprehenderi.</p>
<div className="footer-social-icons">
  <img src={assets.facebook_icon} alt="Facebook"/>
   <img src={assets.twitter_icon} alt="Twitter"/>
    <img src={assets.linkedin_icon} alt="LinkedIn"/>
</div>
        </div>
         <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
<<<<<<< HEAD
            <li onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</li>
            <li onClick={() => { navigate('/'); setTimeout(() => document.getElementById('explore-menu')?.scrollIntoView({ behavior: 'smooth' }), 100); }}>About Us</li>
            <li onClick={() => { navigate('/'); setTimeout(() => document.getElementById('app-download')?.scrollIntoView({ behavior: 'smooth' }), 100); }}>Delivery</li>
            <li onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}>Privacy Policy</li>
=======
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
          </ul>
        </div>
        <div className="footer-content-right">
<h2>GET IN TOUCH</h2>
<ul>
  <li>+123-456-7890</li>
  <li>Email: contact@foodie.com</li>
</ul>
        </div>
        </div>
        <hr/>
        <p className='footer-copyright'>Copyright &copy; 2024 Foodie. All rights reserved.</p>
    </div>
  )
}

export default Footer
