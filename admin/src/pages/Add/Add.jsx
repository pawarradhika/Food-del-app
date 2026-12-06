import React, {useState} from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const Add = ({url}) => {
const [image, setImage] = useState(false);
const [data, setData] = useState({
  name: '',
  description: '',
 price: '',
   category: 'Salad'
})
const onChangeHandler = (event) => {
  const name = event.target.name;
  const value = event.target.value;
  setData(data=>({...data, [name]: value}))
}

const onSubmitHandler = async (event) => {
  event.preventDefault();
<<<<<<< HEAD
  if (!image) {
    toast.error("Please upload an image");
    return;
  }
  if (!data.name.trim() || !data.description.trim()) {
    toast.error("Please enter product name and description");
    return;
  }
  if (!Number(data.price) || Number(data.price) <= 0) {
    toast.error("Please enter a valid positive price");
    return;
  }
  const formData = new FormData();
  formData.append('name', data.name.trim());
  formData.append('description', data.description.trim());
  formData.append('price',Number(data.price));
  formData.append('category', data.category);
  formData.append('image', image);
  try {
    const response = await axios.post(`${url}/api/food/add`, formData);
    if(response.data.success){
      setData({
        name: '',
        description: '',
        price: '',
        category: 'Salad'
      })
      setImage(false)
      toast.success(response.data.message)
    }
    else{
      toast.error(response.data.message)
    }
  } catch (error) {
    console.error(error);
    toast.error("Unable to add product");
=======
  const formData = new FormData();
  formData.append('name', data.name);
  formData.append('description', data.description);
  formData.append('price',Number(data.price));
  formData.append('category', data.category);
  formData.append('image', image);
  const response = await axios.post(`${url}/api/food/add`, formData);
  if(response.data.success){
setData({
  name: '',
  description: '',
 price: '',
   category: 'Salad'
})
setImage(false)
toast.success(response.data.message)
  }
  else{
toast.error(response.data.message)
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  }
}
 return (
    <div className='add'>
      <form className='flex-col' onSubmit={onSubmitHandler}>
        <div className="add-img-upload flex-col">
          <p>Upload Image</p>
          <label htmlFor='image'>
            <img src={image?URL.createObjectURL(image):assets.upload_area} alt=''/>
          </label>
<<<<<<< HEAD
          <input onChange={(e)=>setImage(e.target.files[0])} type='file' id='image' accept='image/*' hidden/>
        </div>
        <div className="add-product-name flex-col">
<p>Product Name</p>
<input required onChange={onChangeHandler} value={data.name} type='text' name='name' placeholder='Type here'/>
        </div>
        <div className="add-product-description flex-col">
<p>Product description</p>
<textarea required onChange={onChangeHandler} name='description' rows="6" placeholder='Write content here' value={data.description}/>
=======
          <input onChange={(e)=>setImage(e.target.files[0])} type='file' id='image' hidden required/>
        </div>
        <div className="add-product-name flex-col">
<p>Product Name</p>
<input onChange={onChangeHandler} value={data.name} type='text' name='name' placeholder='Type here'/>
        </div>
        <div className="add-product-description flex-col">
<p>Product description</p>
<textarea onChange={onChangeHandler} name='description' rows="6" placeholder='Write content here' value={data.description}/>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
</div>
<div className="add-category-price">
  <div className='add-category flex-col'>
    <p>Product category</p>
<<<<<<< HEAD
    <select onChange={onChangeHandler} name="category" value={data.category}>
      <option value="Salad">Salad</option>
      <option value="Rolls">Rolls</option>
      <option value="Deserts">Deserts</option>
      <option value="Sandwich">Sandwich</option>
      <option value="Cake">Cake</option>
=======
    <select onChange={onChangeHandler} name="category">
      <option value="Salad">Salad</option>
      <option value="Rolls">Rolls</option>
      <option value="Deserts">Deserts</option>
      <option value="Sandwitch">Sandwitch</option>
      <option value="cake">Cake</option>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
      <option value="Pure Veg">Pure Veg</option>
      <option value="Pasta">Pasta</option>
      <option value="Noodles">Noodles</option>
    </select>
  </div>
  <div className="add-price flex-col">
    <p>Product Price</p>
<<<<<<< HEAD
    <input required min="1" step="any" onChange={onChangeHandler} value={data.price} type='number' name='price' placeholder='$20'/>
=======
    <input onChange={onChangeHandler} value={data.price} type='number' name='price' placeholder='$20'/>
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  </div>
</div>
<button type='submit' className='add-btn'>ADD</button>
      </form>
      
    </div>
  )
}

export default Add
