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
  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order,index)=>(
<div key={order._id || index} className="order-item">
<img src={assets.parcel_icon} alt='img'/>
<div>
<p className='order-item-food'>
{(order.items || []).map((item,itemIdx)=>{
if (itemIdx=== (order.items || []).length-1){
  return item.name + " x " + item.quantity
}
else{
  return item.name + " x " + item.quantity + " , "

}
})}
  </p>
  <p className='order-item-name'>{(order.address?.firstName || "")+" "+(order.address?.lastName || "")}</p>
  <div className='order-item-address'>
<p>{(order.address?.street || "")+","}</p>
<p>{(order.address?.city || "")+","+(order.address?.state || "")+","+(order.address?.country || "")+","+(order.address?.zipCode || "")}</p>
  </div>
 <p className='order-item-phone'>{order.address?.phone || ""}</p>

</div>
<p>Items: {(order.items || []).length}</p>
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
