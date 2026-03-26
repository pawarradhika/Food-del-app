import React,{useState} from 'react'
import './Navbar.css'

import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'
import {StoreContext} from '../../context/StoreContext'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'


const Navbar = ({setShowLogin}) => {
const [menu, setMenu] = useState("home");

const {getTotalCartAmount,token,setToken} = useContext(StoreContext);

const navigate = useNavigate();

const logout =() =>{
  localStorage.removeItem("token");
  setToken("");
  navigate("/");
}
          

  return (
    <div className= "navbar">
     <Link to='/'><img src={assets.logo} alt="Tomato Logo" className="logo" /></Link>
      <ul className="navbar-menu">
        <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</Link>
        <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
        <a href='#app-download' onClick={()=>setMenu("mobile-app")} className= {menu==="mobile-app"?"active":""}>Mobile-app</a>
        <a href='#footer' onClick={()=>setMenu("contact-us")} className= {menu==="contact-us"?"active":""}>Contact Us</a>
      </ul>
      <div className="navbar-right">
<img src={assets.search_icon} alt="Search Icon" className="navbar-search-icon"/>
<div className="navbar-cart">
  <Link to='/cart'><img src={assets.basket_icon} alt="Cart Icon" className="navbar-cart-icon"/></Link>
  <div className={getTotalCartAmount()===0?"":"dot"}></div>
</div>
{!token?<button className="signin-btn" onClick={()=>setShowLogin(true)}>Sign In</button>:<div className='navbar-profile'>
  <img src={assets.profile_icon}  alt="Profile Icon"  />
<ul className="nav-profile-dropdown">
  <li onClick={()=>navigate('/myorders')}><img src={assets.bag_icon} alt="Bag Icon"/><p>Orders</p></li>
  <hr/>
  <li onClick={logout}><img src={assets.logout_icon} alt="Logout Icon"/><p>Logout</p></li>
</ul>

      </div>}
      </div>
    </div>
    
  )
}


export default Navbar
