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
        {getTotalCartAmount() === 0 && (
          <p style={{ padding: "20px 8px", color: "#6b6b6b" }}>Your cart is empty.</p>
        )}
        {food_list.map((item)=>{
 if(cartItems?.[item._id] > 0){
            return(
              <div  key={item._id} >
              <div className="cart-items-title cart-items-item">
               <img src={getImageSrc(item.image)} alt={item.name}/>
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
  <button onClick={handleCheckout}>PROCEED TO CHECKOUT</button>
</div>
<div className="cart-promocode">
  <div>
    <p>If you have a promo code, Enter it here</p>
    <div className="cart-promocode-input">
      <input type="text" placeholder='promo code' value={promoCode} onChange={(e)=>setPromoCode(e.target.value)}/>
      <button type="button" onClick={handlePromoSubmit}>Submit</button>
    </div>
    {promoMessage && <p style={{marginTop: "8px", fontSize: "13px"}}>{promoMessage}</p>}
  </div>
</div>
    </div>
    </div>
  )
}

export default Cart
