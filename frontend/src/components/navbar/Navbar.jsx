import React,{useState} from 'react'
import './Navbar.css'

<<<<<<< HEAD
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'
import {StoreContext} from '../../context/StoreContext'
import { useContext } from 'react'
=======
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'
import {StoreContext} from '../../context/StoreContext'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3


const Navbar = ({setShowLogin}) => {
const [menu, setMenu] = useState("home");
<<<<<<< HEAD
const [showSearch, setShowSearch] = useState(false);
const [showProfileMenu, setShowProfileMenu] = useState(false);

const {getTotalCartAmount,token,setToken,setCartItems,searchQuery,setSearchQuery} = useContext(StoreContext);

const navigate = useNavigate();
const location = useLocation();

const handleSectionNav = (menuName, sectionId) => {
  setMenu(menuName);
  if (location.pathname !== "/") {
    navigate("/");
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  } else {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }
};

const handleSearchChange = (e) => {
  const value = e.target.value;
  setSearchQuery(value);
  if (location.pathname !== "/") {
    navigate("/");
  }
  if (value.trim()) {
    setTimeout(() => {
      document.getElementById("food-display")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }
};

const logout =() =>{
  localStorage.removeItem("token");
  setMenu("home");
  setSearchQuery("");
  setShowProfileMenu(false);
  setToken("");
  setCartItems({});
  window.location.replace("/");
=======

const {getTotalCartAmount,token,setToken} = useContext(StoreContext);

const navigate = useNavigate();

const logout =() =>{
  localStorage.removeItem("token");
  setToken("");
  navigate("/");
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
}
          

  return (
    <div className= "navbar">
<<<<<<< HEAD
     <Link to='/' onClick={()=>{setMenu("home"); setSearchQuery(""); setShowProfileMenu(false);}}><img src={assets.logo} alt="Tomato Logo" className="logo" /></Link>
      <ul className="navbar-menu">
        <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</Link>
        <a href='#explore-menu' onClick={(e)=>{e.preventDefault(); handleSectionNav("menu", "explore-menu");}} className={menu==="menu"?"active":""}>Menu</a>
        <a href='#footer' onClick={(e)=>{e.preventDefault(); handleSectionNav("contact-us", "footer");}} className= {menu==="contact-us"?"active":""}>Contact Us</a>
      </ul>
      <div className="navbar-right">
{showSearch && (
  <input
    type="text"
    className="navbar-search-input"
    placeholder="Search dishes..."
    value={searchQuery}
    onChange={handleSearchChange}
    autoFocus
  />
)}
<img
  src={assets.search_icon}
  alt="Search Icon"
  className="navbar-search-icon"
  onClick={() => {
    if (showSearch) {
      setSearchQuery("");
    }
    setShowSearch(prev => !prev);
  }}
/>
=======
     <Link to='/'><img src={assets.logo} alt="Tomato Logo" className="logo" /></Link>
      <ul className="navbar-menu">
        <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</Link>
        <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
        <a href='#app-download' onClick={()=>setMenu("mobile-app")} className= {menu==="mobile-app"?"active":""}>Mobile-app</a>
        <a href='#footer' onClick={()=>setMenu("contact-us")} className= {menu==="contact-us"?"active":""}>Contact Us</a>
      </ul>
      <div className="navbar-right">
<img src={assets.search_icon} alt="Search Icon" className="navbar-search-icon"/>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
<div className="navbar-cart">
  <Link to='/cart'><img src={assets.basket_icon} alt="Cart Icon" className="navbar-cart-icon"/></Link>
  <div className={getTotalCartAmount()===0?"":"dot"}></div>
</div>
<<<<<<< HEAD
{!token?<button className="signin-btn" onClick={()=>setShowLogin(true)}>Sign In</button>:<div className={`navbar-profile ${showProfileMenu ? "open" : ""}`} onClick={()=>setShowProfileMenu(prev=>!prev)} onMouseLeave={()=>setShowProfileMenu(false)}>
  <img src={assets.profile_icon}  alt="Profile Icon"  />
<ul className="nav-profile-dropdown">
  <li onClick={(e)=>{e.stopPropagation(); setShowProfileMenu(false); navigate('/myorders');}}><img src={assets.bag_icon} alt="Bag Icon"/><p>Orders</p></li>
  <hr/>
  <li onClick={(e)=>{e.stopPropagation(); setShowProfileMenu(false); logout();}}><img src={assets.logout_icon} alt="Logout Icon"/><p>Logout</p></li>
=======
{!token?<button className="signin-btn" onClick={()=>setShowLogin(true)}>Sign In</button>:<div className='navbar-profile'>
  <img src={assets.profile_icon}  alt="Profile Icon"  />
<ul className="nav-profile-dropdown">
  <li onClick={()=>navigate('/myorders')}><img src={assets.bag_icon} alt="Bag Icon"/><p>Orders</p></li>
  <hr/>
  <li onClick={logout}><img src={assets.logout_icon} alt="Logout Icon"/><p>Logout</p></li>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
</ul>

      </div>}
      </div>
    </div>
    
  )
}


export default Navbar
