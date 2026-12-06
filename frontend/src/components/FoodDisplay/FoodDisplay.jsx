import React from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import { useContext } from 'react'
import FoodItem from '../FoodItem/FoodItem'

<<<<<<< HEAD
const normalizeCategory = (value = "") => {
  const normalized = value.trim().toLowerCase();
  if (normalized === "salads") return "salad";
  if (normalized === "sandwitch") return "sandwich";
  if (normalized === "desserts") return "deserts";
  return normalized;
};

const FoodDisplay = ({category}) => {
const {food_list, searchQuery} = useContext(StoreContext)

const selectedCategory = normalizeCategory(category);
const filteredFood = food_list?.filter(item => {
  const itemCategory = normalizeCategory(item.category);
  const categoryMatch =
    category === "All" ||
    selectedCategory === itemCategory ||
    (selectedCategory === "salad" && itemCategory.includes("salad"));
  const searchMatch =
    !searchQuery || item.name?.toLowerCase().includes(searchQuery.toLowerCase());
  return categoryMatch && searchMatch;
}) || [];
=======
const FoodDisplay = ({category}) => {
const {food_list} = useContext(StoreContext)
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3

return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className='food-display-list'>
<<<<<<< HEAD
        {filteredFood.map((item,index)=>(
<FoodItem
key={item._id || index}
=======
        {food_list?.filter(item => 
category === "All" || 
category.toLowerCase() === item.category.toLowerCase()
).map((item,index)=>(
<FoodItem
key={index}
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
id={item._id}
name={item.name}
description={item.description}
price={item.price}
image={item.image}
/>
))}
      </div>
<<<<<<< HEAD
      {food_list?.length > 0 && filteredFood.length === 0 && (
        <p style={{ marginTop: "16px", color: "#676767" }}>No dishes found.</p>
      )}
=======
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
    </div>
  )
}

export default FoodDisplay
