import React from 'react'
import Navbar from './components/navbar/Navbar.jsx'
import { Route, Routes } from 'react-router-dom'

import Home from './pages/Home/Home.jsx'
import Cart from './pages/Cart/Cart.jsx'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder.jsx'
import Footer from './components/Footer/Footer.jsx'
import { useState } from 'react'
import LoginPopup from './components/LoginPopup/LoginPopup.jsx'
import Verify from './pages/verify/verify.jsx'
import MyOrders from './pages/MyOrders/MyOrders.jsx'


const App = () => {

  const [showLogin, setShowLogin] = useState(false);
  return (
    <>
    {showLogin?<LoginPopup setShowLogin={setShowLogin} />:<></>}
    <div className="App">
      <Navbar setShowLogin={setShowLogin} />
      <Routes>
        <Route path='/' element ={<Home/>}/>
<<<<<<< HEAD
         <Route path='/cart' element ={<Cart setShowLogin={setShowLogin}/>}/>
<Route path='/order' element ={<PlaceOrder/>}/>
<Route path='/verify' element ={<Verify/>}/>
<Route path='/myorders' element ={<MyOrders/>}/>
        <Route path='*' element={<Home/>}/>
=======
         <Route path='/cart' element ={<Cart/>}/>
<Route path='/order' element ={<PlaceOrder/>}/>
<Route path='/verify' element ={<Verify/>}/>
<Route path='/myorders' element ={<MyOrders/>}/>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
      </Routes>
    </div>
    <Footer/>
    </>
  )
}

export default App
