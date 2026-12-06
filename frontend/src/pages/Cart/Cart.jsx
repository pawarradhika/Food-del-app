<<<<<<< HEAD
import React, { useContext, useState } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const Cart = ({setShowLogin}) => {

const{cartItems, food_list, removeFromCart, getTotalCartAmount, getImageSrc, token}=useContext(StoreContext);
const [promoCode, setPromoCode] = useState("");
const [promoMessage, setPromoMessage] = useState("");
const navigate = useNavigate();

const handleCheckout = () => {
  if (getTotalCartAmount() === 0) {
    alert("Your cart is empty");
    return;
  }
  if (!token) {
    alert("Please sign in to proceed to checkout");
    if (setShowLogin) {
      setShowLogin(true);
    }
    return;
  }
  navigate('/order');
};

const handlePromoSubmit = () => {
  if (!promoCode.trim()) {
    setPromoMessage("Please enter a promo code.");
    return;
  }
  setPromoMessage("Invalid or expired promo code.");
};

=======
import React from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const Cart = () => {

const{cartItems, food_list, removeFromCart, getTotalCartAmount, url}=useContext(StoreContext);
const navigate = useNavigate();

>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br/>
        <hr/>
<<<<<<< HEAD
        {getTotalCartAmount() === 0 && (
          <p style={{ padding: "20px 8px", color: "#6b6b6b" }}>Your cart is empty.</p>
        )}
=======
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
        {food_list.map((item)=>{
 if(cartItems?.[item._id] > 0){
            return(
              <div  key={item._id} >
              <div className="cart-items-title cart-items-item">
<<<<<<< HEAD
               <img src={getImageSrc(item.image)} alt={item.name}/>
=======
               <img src={url+"/images/"+item.image} alt=""/>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
                <p>{item.name}</p>
                <p>${item.price}</p>
                <p>{cartItems[item._id]}</p>
                <p>${item.price*cartItems[item._id]}</p>
                <p onClick={()=>removeFromCart(item._id)} className='cross'>x</p>
              </div>
              <hr/>
              </div>
            )
          }
        })}
      </div>
    
    <div className="cart-bottom">
<div className="cart-total">
  <h2>Cart Totals</h2>
  <div>
    <div className="cart-total-details">
<p>Subtotal</p>
<p>${getTotalCartAmount()}</p>
    </div>
    <hr/>
    <div className="cart-total-details">
<p>Delivery Fee</p>
<p>${getTotalCartAmount()===0 ? 0 : 2}</p>
    </div>
    <hr/>
    <div className="cart-total-details">
      <b>Total</b>
      <b>${getTotalCartAmount()===0 ? 0 : getTotalCartAmount() + 2}</b>
    </div>

  </div>
<<<<<<< HEAD
  <button onClick={handleCheckout}>PROCEED TO CHECKOUT</button>
=======
  <button onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
</div>
<div className="cart-promocode">
  <div>
    <p>If you have a promo code, Enter it here</p>
    <div className="cart-promocode-input">
<<<<<<< HEAD
      <input type="text" placeholder='promo code' value={promoCode} onChange={(e)=>setPromoCode(e.target.value)}/>
      <button type="button" onClick={handlePromoSubmit}>Submit</button>
    </div>
    {promoMessage && <p style={{marginTop: "8px", fontSize: "13px"}}>{promoMessage}</p>}
=======
      <input type="text" placeholder='promo code'/>
      <button>Submit</button>
    </div>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  </div>
</div>
    </div>
    </div>
  )
}

export default Cart
