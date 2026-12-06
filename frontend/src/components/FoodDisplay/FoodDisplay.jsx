import React from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import { useContext } from 'react'
import FoodItem from '../FoodItem/FoodItem'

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

return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className='food-display-list'>
        {filteredFood.map((item,index)=>(
<FoodItem
key={item._id || index}
id={item._id}
name={item.name}
description={item.description}
price={item.price}
image={item.image}
/>
))}
      </div>
      {food_list?.length > 0 && filteredFood.length === 0 && (
        <p style={{ marginTop: "16px", color: "#676767" }}>No dishes found.</p>
      )}
    </div>
  )
}

export default FoodDisplay
