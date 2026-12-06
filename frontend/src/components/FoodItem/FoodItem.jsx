import React,{useContext} from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
<<<<<<< HEAD
=======
import { useState } from 'react'
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
import { StoreContext } from '../../context/StoreContext'
const FoodItem = ({id,name,price,description,image}) => {

  
<<<<<<< HEAD
  const {cartItems, addToCart, removeFromCart, getImageSrc} = useContext(StoreContext);
  return (
    <div className='food-item'>
      <div className='food-item-img-container'>
        <img className='food-item-image' src={getImageSrc(image)} alt={name}/>
=======
  const {cartItems, addToCart, removeFromCart,url} = useContext(StoreContext);
  return (
    <div className='food-item'>
      <div className='food-item-img-container'>
        <img className='food-item-image' src={url+"/images/"+image} alt=""/>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
{ !cartItems?.[id]
?<img className='add' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt=""/>
        :<div className='item-item-counter'>
          <img src={assets.remove_icon_red} alt="" onClick={()=>removeFromCart(id)}/>
          <p>{cartItems?.[id]}</p>
          <img onClick={()=>addToCart(id)} src={assets.add_icon_green} alt=""/>
        </div>
        }
      </div>
      <div className='food-item-info'>
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="Rating stars"/>
        </div>
        <p className='food-item-desc'>{description}</p>
        <p className='food-item-price'>${price}</p>
      </div>
    </div>
  )
}

export default FoodItem
