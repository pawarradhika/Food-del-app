import foodModel from '../models/FoodModel.js';
import fs from 'fs';
<<<<<<< HEAD
=======
import multer from "multer";
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3


//add food item
const addFood = async (req,res) => {
<<<<<<< HEAD
  if (!req.file) {
    return res.json({success:false,message:"Image is required"});
  }
=======
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  let image_filename = `${req.file.filename}`;


  const food = new foodModel({
    name: req.body.name,
    description: req.body.description,
    price:req.body.price,
    category: req.body.category,
   image: image_filename
  })
try{
  await food.save();
  res.json({success:true,message:"Food Added"})

}catch(error) {
  console.log("FULL ERROR:", error);
  res.json({success:false,message:error.message})
}

}
// all food list
const listFood = async(req,res) => {
try{
  const foods = await foodModel.find({});
  res.json({success:true,data:foods})
}catch (error){
  console.log(error);
  res.json({success:false,message:"Error"})
}

}
//remove food item
const removeFood = async (req,res) =>{
  try{
<<<<<<< HEAD
     const food = await foodModel.findById(req.body?.id);
     if (!food) {
       return res.json({success:false,message:"Food not found"});
     }
=======
     const food = await foodModel.findById(req.body.id);
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
fs.unlink(`uploads/${food.image}`,()=>{})

await foodModel.findByIdAndDelete(req.body.id);
res.json({success:true,message:"Food Removed"})

  }catch (error){
console.log(error);
res.json({success:false,message:"Error"})
  }
  
}
export {addFood,listFood,removeFood}


