import React from 'react'
import './Orders.css'
import { useState } from 'react';
import {toast} from "react-toastify"
import { useEffect } from 'react';
import axios from "axios";
import {assets} from "../../assets/assets"

const Orders = ({url}) => {

  const [orders,setOrders] = useState([]);

  const fetchAllOrders = async () => {
<<<<<<< HEAD
    try {
      const response = await axios.get(url+"/api/order/list");
      if (response.data.success && Array.isArray(response.data.data)) {
        setOrders(response.data.data);
      } else {
        toast.error("Error");
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to fetch orders");
    }
  }

  const statusHandler = async (event,orderId) =>{
    try {
      const response = await axios.post(url+"/api/order/status",{orderId,
        status:event.target.value
      })
      if (response.data.success) {
        toast.success("Status updated");
        await fetchAllOrders();
      } else {
        toast.error(response.data.message || "Unable to update status");
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to update status");
    }
  }

 useEffect(()=>{
    let active = true;
    const loadOrders = async () => {
      try {
        const response = await axios.get(url+"/api/order/list");
        if (!active) return;
        if (response.data.success && Array.isArray(response.data.data)) {
          setOrders(response.data.data);
        } else {
          toast.error("Error");
        }
      } catch (error) {
        console.error(error);
        if (active) {
          toast.error("Unable to fetch orders");
        }
      }
    };
    loadOrders();
    return () => { active = false; };
  },[url])
=======
const response = await axios.get(url+"/api/order/list");
if (response.data.success) {
  setOrders(response.data.data)
console.log(response.data.data);
}
else{
toast.error("Error")
}
  }

  const statusHandler = async (event,orderId) =>{
const response = await axios.post(url+"/api/order/status",{orderId,
  status:event.target.value
})
if (response.data.success) {
  await fetchAllOrders();
}
  }

 useEffect(()=>{
fetchAllOrders();
  },[])
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order,index)=>(
<<<<<<< HEAD
<div key={order._id || index} className="order-item">
<img src={assets.parcel_icon} alt='img'/>
<div>
<p className='order-item-food'>
{(order.items || []).map((item,itemIdx)=>{
if (itemIdx=== (order.items || []).length-1){
=======
<div key={index} className="order-item">
<img src={assets.parcel_icon} alt='img'/>
<div>
<p className='order-item-food'>
{order.items.map((item,index)=>{
if (index===order.items.length-1){
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  return item.name + " x " + item.quantity
}
else{
  return item.name + " x " + item.quantity + " , "

}
})}
  </p>
<<<<<<< HEAD
  <p className='order-item-name'>{(order.address?.firstName || "")+" "+(order.address?.lastName || "")}</p>
  <div className='order-item-address'>
<p>{(order.address?.street || "")+","}</p>
<p>{(order.address?.city || "")+","+(order.address?.state || "")+","+(order.address?.country || "")+","+(order.address?.zipCode || "")}</p>
  </div>
 <p className='order-item-phone'>{order.address?.phone || ""}</p>

</div>
<p>Items: {(order.items || []).length}</p>
=======
  <p className='order-item-name'>{order.address.firstName+" "+order.address.lastName}</p>
  <div className='order-item-address'>
<p>{order.address.street+","}</p>
<p>{order.address.city+","+order.address.state+","+order.address.country+","+order.address.zipCode}</p>
  </div>
 <p className='order-item-phone'>{order.address.phone}</p>

</div>
<p>Items: {order.items.length}</p>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
       <p>${order.amount}</p>
       <select onChange={(event)=>statusHandler(event,order._id)} value={order.status}>
        <option value="Food Processing">Food Processing</option>
        <option value="Out for delivery">Out for delivery</option>
        <option value="Delivered">Delivered</option>
       </select>
      </div>
  ))}
  </div>
  </div>
  )
}

export default Orders
