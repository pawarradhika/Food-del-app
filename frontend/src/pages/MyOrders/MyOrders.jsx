<<<<<<< HEAD
import React, {useCallback, useContext, useEffect, useState} from 'react'
import "./MyOrders.css"
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
=======
import React, {useContext, useState} from 'react'
import "./myorders.css"
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { useEffect } from 'react';
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
import { assets } from '../../assets/assets'

const MyOrders = () => {

const {url,token} = useContext(StoreContext)
  const [data, setData] = useState([]);
<<<<<<< HEAD
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(url+"/api/order/userorders",{},{headers:{token:token}});
      if (response.data.success && Array.isArray(response.data.data)) {
        setData(response.data.data);
      } else {
        setError(response.data.message || "Unable to load orders.");
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      setError("Unable to connect to the server to load orders.");
    } finally {
      setLoading(false);
    }
  }, [url, token]);

  useEffect(() => {
    if (!token) return;
    let active = true;
    const loadOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await axios.post(url+"/api/order/userorders",{},{headers:{token:token}});
        if (!active) return;
        if (response.data.success && Array.isArray(response.data.data)) {
          setData(response.data.data);
        } else {
          setError(response.data.message || "Unable to load orders.");
        }
      } catch (err) {
        console.error("Failed to fetch orders:", err);
        if (active) {
          setError("Unable to connect to the server to load orders.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    loadOrders();
    return () => { active = false; };
  },[url, token])
=======

  const fetchOrders = async () => {
    const response = await axios.post(url+"/api/order/userorders",{},{headers:{token:token}})
    setData(response.data.data)
    
  }

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  },[token])
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3


  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
<<<<<<< HEAD
        {!token && <p>Please sign in to view your orders.</p>}
        {token && loading && <p>Loading orders...</p>}
        {token && !loading && error && <p style={{color: "tomato"}}>{error}</p>}
        {token && !loading && !error && data.length === 0 && (
          <p>No orders found yet.</p>
        )}
        {data.map((order,index) =>{
          const items = order.items || [];
          return(
            <div key={order._id || index} className='my-orders-order'>
              <img src={assets.parcel_icon} alt="img"/>
              <p>{items.map((item,itemIdx)=>{
                if (itemIdx=== items.length-1){
=======
        {data.map((order,index) =>{
          return(
            <div key={index} className='my-orders-order'>
              <img src={assets.parcel_icon} alt="img"/>
              <p>{order.items.map((item,index)=>{
                if (index=== order.items.length-1){
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
                  return item.name+" x "+item.quantity
                }
                else{
                   return item.name+" x "+item.quantity+" , "
                }
                })}</p>
                <p>${order.amount}.00</p>
<<<<<<< HEAD
                <p>Items: {items.length}</p>
=======
                <p>Items: {order.items.length}</p>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
                <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                <button onClick={fetchOrders}>Track Order</button>
              </div>
          )
        })}
      </div>
      
    </div>
  )
}

export default MyOrders
