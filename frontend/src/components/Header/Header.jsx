import React from 'react'
import './Header.css'
<<<<<<< HEAD
import { assets } from '../../assets/assets'

const Header = () => {
  return (
    <div className='header' style={{ backgroundImage: `url(${assets.header_img})` }}>
=======
const Header = () => {
  return (
    <div className='header'>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
      <div className='header-contents'>
<h2>Order your 
  < br/>
  favourite food here</h2>
         <p>Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise.</p>
<<<<<<< HEAD
<button onClick={() => document.getElementById('explore-menu')?.scrollIntoView({ behavior: 'smooth' })}>View Menu</button>
=======
<button>View Menu</button>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
      </div>
    </div>
  )
}

export default Header
