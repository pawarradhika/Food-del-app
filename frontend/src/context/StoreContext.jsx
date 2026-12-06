import { createContext, useCallback, useEffect, useState } from 'react'
import axios from "axios";
import { food_list as default_food_list } from '../assets/assets';

export const StoreContext = createContext(null)
const StoreContextProvider = (props)=>{

const [cartItems, setCartItems] = useState({});
const url = "http://localhost:4000"
const [token, setToken] = useState(() => localStorage.getItem("token") || "");
const [food_list, setFoodList] = useState(default_food_list);
const [searchQuery, setSearchQuery] = useState("");
const [isLoaded, setIsLoaded] = useState(false);

const addToCart = async (itemId)=>{
  if (!cartItems?.[itemId]){
setCartItems(prev=>({...prev, [itemId]:1}))
  }
  else {
setCartItems(prev=>({...prev, [itemId]:prev[itemId]+1}))
  }
  if (token){
    try {
      await axios.post(url+"/api/cart/add",{itemId},{headers:{token}})
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  }
}

const removeFromCart = async (itemId)=>{
setCartItems(prev=>({
  ...prev,
  [itemId]: Math.max((prev?.[itemId] || 0) - 1, 0)
}))
if(token){
  try {
    await axios.post(url+"/api/cart/remove",{itemId},{headers:{token}})
  } catch (error) {
    console.error("Failed to remove from cart:", error);
  }
}
}
const getTotalCartAmount = useCallback(()=>{
  let totalAmount = 0;
  for (const item in cartItems)
    {
    if (cartItems[item] >0) {
       let itemInfo = food_list?.find((product)=>product._id === item);
       if (itemInfo) {
         totalAmount += itemInfo.price * cartItems[item];
       }
  }
    }
   return totalAmount;
 
}, [cartItems, food_list])
const fetchFoodList = async () => {
  try {
    const response = await axios.get(url+"/api/food/list");
    if (response.data.success && Array.isArray(response.data.data) && response.data.data.length > 0) {
      setFoodList(response.data.data);
    }
  } catch (error) {
    console.error("Failed to fetch food list:", error);
  }
}

const loadCartData = useCallback(async (authToken)=>{
  try {
    const response = await axios.post(url+"/api/cart/get",{}, {headers:{token: authToken}});
    if (response.data.success && response.data.cartData) {
      setCartItems(response.data.cartData);
    }
  } catch (error) {
    console.error("Failed to load cart data:", error);
  }
}, [url])

useEffect(()=>{
  async function loadData() {
    await fetchFoodList();

    const storedToken = localStorage.getItem("token");

    if (storedToken){
      setToken(storedToken);
      await loadCartData(storedToken);
    }
    setIsLoaded(true);
  }
  loadData();
},[loadCartData])
const getImageSrc = (image) => {
  if (typeof image === "string" && !image.startsWith("http") && !image.startsWith("/") && !image.startsWith("data:")) {
    return url + "/images/" + image;
  }
  return image;
};

const contextValue ={
food_list,
cartItems,
setCartItems,
addToCart,
removeFromCart,
getTotalCartAmount,
loadCartData,
getImageSrc,
searchQuery,
setSearchQuery,
isLoaded,
url,
token,
setToken
  }
  return(
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  )
}
export default StoreContextProvider