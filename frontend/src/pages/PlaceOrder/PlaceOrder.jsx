import React, { useState, useContext, useEffect } from 'react'
import './PlaceOrder.css'
import axios from 'axios'
import { StoreContext } from '../../context/StoreContext'
<<<<<<< HEAD
import { useLocation, useNavigate } from 'react-router-dom'
=======
import { useNavigate } from 'react-router-dom'
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3




const PlaceOrder = () => {

<<<<<<< HEAD
  const {getTotalCartAmount,token,food_list,cartItems,setCartItems,url,isLoaded} = useContext(StoreContext);
  const [paymentMethod, setPaymentMethod] = useState("stripe");
=======
  const {getTotalCartAmount,token,food_list,cartItems,url} = useContext(StoreContext);
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3

  const [data, setData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipCode:"",
    country:"",
    phone:""
  })

  const onChangeHandler = (event)=>{
    const name = event.target.name;
<<<<<<< HEAD
    let value = event.target.value;
    if (name === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10);
    } else if (name === "zipCode") {
      value = value.replace(/\D/g, "");
    } else if (name === "firstName" || name === "lastName" || name === "city" || name === "state" || name === "country") {
      value = value.replace(/[^A-Za-z\s'-]/g, "");
    }
=======
    const value = event.target.value;
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
    setData(data=>({...data, [name]:value}))
  }

  const placeOrder = async (event) =>{
event.preventDefault();
<<<<<<< HEAD
if (data.firstName.trim().length < 2 || data.lastName.trim().length < 2) {
  alert("Please enter a valid first and last name.");
  return;
}
if (!/^[0-9]{10}$/.test(data.phone)) {
  alert("Please enter a valid 10-digit phone number.");
  return;
}
if (!/^[0-9]{4,10}$/.test(data.zipCode)) {
  alert("Please enter a valid numeric zip code.");
  return;
}
if (data.street.trim().length < 3 || data.city.trim().length < 2 || data.state.trim().length < 2 || data.country.trim().length < 2) {
  alert("Please enter a complete valid delivery address.");
  return;
}
=======
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
let orderItems = [];
food_list?.forEach((item)=>{
  if(cartItems?.[item._id] > 0){
    let itemInfo = {...item};
    itemInfo.quantity = cartItems[item._id];
    orderItems.push(itemInfo);
  }
});
if(orderItems.length === 0){
  alert("Your cart is empty");
  return;
}


  if(!token){
    alert("Please login first");
    return;
  }

let orderData = {
<<<<<<< HEAD
  address: {
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: data.email.trim(),
    street: data.street.trim(),
    city: data.city.trim(),
    state: data.state.trim(),
    zipCode: data.zipCode.trim(),
    country: data.country.trim(),
    phone: data.phone.trim(),
  },
  items:orderItems,
  amount:getTotalCartAmount() + 2,
  paymentMethod,
=======
  address:data,
  items:orderItems,
  amount:getTotalCartAmount() + 2,
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
}
try{

  let response = await axios.post(
    url+"/api/order/place",
    orderData,
    {headers:{token}}
  );

  if(response.data.success){
<<<<<<< HEAD
    if (response.data.cod) {
      navigate("/myorders", { replace: true });
      setCartItems({});
    } else {
      const {session_url} = response.data;
      window.location.replace(session_url);
    }
=======
    const {session_url} = response.data;
    window.location.replace(session_url);
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  }else{
  console.log(response.data);
  alert(response.data.message);
}
}catch(error){
  console.log(error);
  alert("Server Error");
}
  }

  const navigate= useNavigate();
<<<<<<< HEAD
  const location = useLocation();

  useEffect(()=>{
    if (location.pathname !== '/order') return;
    if(!token){
      navigate('/cart')
    }
    else if(isLoaded && getTotalCartAmount()===0)
    {
      navigate('/cart')
    }
  },[token, isLoaded, getTotalCartAmount, navigate, location.pathname])
=======

  useEffect(()=>{
    if(!token){
navigate('/cart')

    }
    else if(getTotalCartAmount()===0)
    {
      navigate('/cart')
    }
  },[token])
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3

  
 
  return (
  <form onSubmit={placeOrder} className='place-order'>
    <div className="place-order-left">
<p className="title">Delivery Information</p>
<div className="multi-fields">
<<<<<<< HEAD
  <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" pattern="^[A-Za-z\s'-]{2,}$" title="Letters only (at least 2 characters)" placeholder='First Name'  />

  <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" pattern="^[A-Za-z\s'-]{2,}$" title="Letters only (at least 2 characters)" placeholder='Last Name'/>
</div>
<input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email Address'/>
<input required name='street' onChange={onChangeHandler} value={data.street} type="text" minLength={3} placeholder='Street'/>
<div className="multi-fields">
  <input required name='city' onChange={onChangeHandler} value={data.city} type="text" pattern="^[A-Za-z\s'-]{2,}$" title="Letters only (at least 2 characters)" placeholder='City'/>
  <input required name='state' onChange={onChangeHandler} value={data.state} type="text" pattern="^[A-Za-z\s'-]{2,}$" title="Letters only (at least 2 characters)" placeholder='State'/>
</div>
<div className="multi-fields">
  <input required name='zipCode' onChange={onChangeHandler} value={data.zipCode} type="text" inputMode="numeric" pattern="^[0-9]{4,10}$" minLength={4} maxLength={10} title="Enter 4 to 10 digits" placeholder='Zip code'/>
  <input required name='country' onChange={onChangeHandler} value={data.country} type="text" pattern="^[A-Za-z\s'-]{2,}$" title="Letters only (at least 2 characters)" placeholder='Country'/>
    </div>
    <input required name='phone' onChange={onChangeHandler} value={data.phone} type="tel" inputMode="numeric" pattern="^[0-9]{10}$" minLength={10} maxLength={10} title="Enter a 10-digit phone number" placeholder='Phone'/>
=======
  <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name'  />

  <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last Name'/>
</div>
<input required name='email' onChange={onChangeHandler} value={data.email} type="text" placeholder='Email Address'/>
<input required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Street'/>
<div className="multi-fields">
  <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City'/>
  <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State'/>
</div>
<div className="multi-fields">
  <input required name='zipCode' onChange={onChangeHandler} value={data.zipCode} type="text" placeholder='Zip code'/>
  <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country'/>
    </div>
    <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone'/>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
    </div>
    <div className="place-order-right">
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
  <div className="payment-methods">
    <p className="payment-title">Payment Method</p>
    <label className="payment-option">
      <input
        type="radio"
        name="paymentMethod"
        value="stripe"
        checked={paymentMethod === "stripe"}
        onChange={(e) => setPaymentMethod(e.target.value)}
      />
      <span>Online Payment (Stripe)</span>
    </label>
    <label className="payment-option">
      <input
        type="radio"
        name="paymentMethod"
        value="cod"
        checked={paymentMethod === "cod"}
        onChange={(e) => setPaymentMethod(e.target.value)}
      />
      <span>Cash on Delivery</span>
    </label>
  </div>
  <button type='submit'>{paymentMethod === "cod" ? "PLACE ORDER" : "PROCEED TO PAYMENT"}</button>
=======
  <button type='submit'>PROCEED TO PAYMENT</button>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
</div>
    </div>
  </form>
  )
}

export default PlaceOrder
