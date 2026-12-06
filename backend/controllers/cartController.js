import userModel from "../models/userModel.js";

// add items to user cart
const addToCart = async (req, res) => {
  try{
<<<<<<< HEAD
    const userId = req.userId || req.body?.userId;
    const itemId = req.body?.itemId;
    if (!itemId) {
      return res.json({success:false, message: "Item ID is required"});
    }
    let userData = await userModel.findById(userId);
    if (!userData) {
      return res.json({success:false, message: "User not found"});
    }
    let cartData = userData.cartData || {};
    if(!cartData[itemId]){
      cartData[itemId] = 1;
    }
    else{
      cartData[itemId] += 1;
    }
    await userModel.findByIdAndUpdate(userId, {cartData});
    res.json({success:true, message: "Added to Cart"});
=======
    let userData = await userModel.findById(req.body.userId);
    let cartData = await userData.cartData;
    if(!cartData[req.body.itemId]){
cartData[req.body.itemId] = 1;
    }
else{
cartData[req.body.itemId] += 1;
}
await userModel.findByIdAndUpdate(req.body.userId, {cartData});
res.json({success:true, message: "Added to Cart"});
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  }catch (error){
    console.log(error);
    res.json({success:false, message: "Error"});
  }
}

//remove items from user cart
const removeFromCart = async (req, res) => {
  try{
<<<<<<< HEAD
    const userId = req.userId || req.body?.userId;
    const itemId = req.body?.itemId;
    if (!itemId) {
      return res.json({success:false, message: "Item ID is required"});
    }
    let userData = await userModel.findById(userId);
    if (!userData) {
      return res.json({success:false, message: "User not found"});
    }
    let cartData = userData.cartData || {};
    if(cartData[itemId]>0){
      cartData[itemId] -= 1;
    }
    await userModel.findByIdAndUpdate(userId, {cartData});
    res.json({success:true, message: "Removed from Cart"});
  } catch (error){
    console.log(error);
    res.json({success:false, message: "Error"});
  }
=======
    let userData = await userModel.findById(req.body.userId);
    let cartData = userData.cartData;
    if(cartData[req.body.itemId]>0){
      cartData[req.body.itemId] -= 1;
    }
      await userModel.findByIdAndUpdate(req.body.userId, {cartData});
      res.json({success:true, message: "Removed from Cart"});
    } catch (error){
      console.log(error);
      res.json({success:false, message: "Error"});
    }
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
}

//fetch user cart data
const getCart = async (req, res) => {
  try{
<<<<<<< HEAD
    const userId = req.userId || req.body?.userId;
    let userData = await userModel.findById(userId);
    if (!userData) {
      return res.json({success:false, message: "User not found"});
    }
    let cartData = userData.cartData || {};
=======
    let userData = await userModel.findById(req.body.userId);
    let cartData = await userData.cartData;
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
    res.json({success:true, cartData});
  } catch (error) {
    console.log(error);
    res.json({success:false, message: "Error"});
  }
}

export { addToCart, removeFromCart, getCart }
