import { useState, useEffect } from 'react'
import './List.css'
import axios from 'axios'
import { toast } from 'react-toastify'
const List = ({url}) => {

  const [list, setList] = useState([]);

  const fetchList = async () => {
<<<<<<< HEAD
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data.success){
        setList(response.data.data || []);
      }
      else{
        toast.error("Error fetching list");
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to fetch list");
=======
    const response =await axios.get(`${url}/api/food/list`);
    
    if (response.data.success){
      setList(response.data.data);
    }
    else{
      toast.error("Error fetching list");
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
    }
  }

const removeFood = async(foodId) => {
<<<<<<< HEAD
  try {
    const response = await axios.post(`${url}/api/food/remove`, {id: foodId});
    await fetchList();
    if (response.data.success){
      toast.success(response.data.message);
    }
    else{
      toast.error("Error");
    }
  } catch (error) {
    console.error(error);
    toast.error("Unable to remove item");
  }
}

  useEffect(() => {
    let active = true;
    const loadList = async () => {
      try {
        const response = await axios.get(`${url}/api/food/list`);
        if (!active) return;
        if (response.data.success){
          setList(response.data.data || []);
        } else {
          toast.error("Error fetching list");
        }
      } catch (error) {
        console.error(error);
        if (active) {
          toast.error("Unable to fetch list");
        }
      }
    };
    loadList();
    return () => { active = false; };
  }, [url])
=======
const response = await axios.post(`${url}/api/food/remove`, {id: foodId});
await fetchList();
if (response.data.success){
  toast.success(response.data.message);
}
else{
  toast.error("Error");
}
}

  useEffect(() => {
    fetchList();
  }, [])
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3

  return (
    <div className='list add flex-col'>
      <p>All foods list</p>
      <div className="list-table">
        <div className='list-table-format title'>
          <b>Image</b>
           <b>Name</b>
            <b>Category</b>
             <b>Price</b>
              <b>Action</b>
        </div>
<<<<<<< HEAD
{list.map((item) => {
=======
{list.map((item, index) => {
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  return (
    <div key={item._id} className='list-table-format'>
      <img src={`${url}/images/`+item.image} alt=''/>
      <p>{item.name}</p>
       <p>{item.category}</p>
        <p>${item.price}</p>
        <p onClick={()=>removeFood(item._id)} className='cursor' >X</p>
        </div>
  )
})}
    </div>
    </div>
  )
}

export default List
  