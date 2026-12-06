import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;



//placing user order for frontend
const placeOrder = async (req,res) =>{

const frontend_url = req.headers.origin || "http://localhost:5173"

  try{
      if(!req.body.items || req.body.items.length === 0){
  return res.json({success:false,message:"Cart is empty"});
      }
    const newOrder = new orderModel({
      userId:req.userId,
      items:req.body.items,
      amount:req.body.amount,
      address:req.body.address,
  })

  if (req.body.paymentMethod === "cod") {
    await newOrder.save();
    await userModel.findByIdAndUpdate(req.userId, { cartData: {} });
    return res.json({ success: true, cod: true, orderId: newOrder._id });
  }

  if(!stripe){
    return res.json({success:false,message:"Stripe is not configured"});
  }

  const line_items = req.body.items.map((item) => ({
price_data:{
  currency:"usd",
  product_data:{
  name:item.name
  },
unit_amount: Math.round(Number(item.price) * 100)
},

quantity:item.quantity
  
  }))


  line_items.push({
    price_data:{
      currency:"usd",
      product_data:{
      name:"Delivery Charges"
      },
      unit_amount:2*100
    },
    quantity:1
    })

const session = await stripe.checkout.sessions.create({
 line_items:line_items,
mode:"payment",
 customer_email: req.body.address?.email || undefined,
 success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
 cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`
})

await newOrder.save();
await userModel.findByIdAndUpdate(req.userId,{cartData:{}})
res.json({success:true,session_url:session.url})
  } catch (error){
  console.log("PLACE ORDER ERROR:", error);
  res.json({success:false, message:error.message})
}
}

const verifyOrder = async (req,res) =>{
  const {orderId,success} = req.body || {};
  try{
    if (!orderId) {
      return res.json({success:false, message:"Order ID is required"});
    }
    if(success=="true" || success===true){
      await orderModel.findByIdAndUpdate(orderId,{payment:true})
      res.json({success:true, message:"Payment Successful"})
  }
  else{
    await orderModel.findByIdAndDelete(orderId);
    res.json({success:false, message:"Payment Failed"})
  }
}catch(error){
  console.log(error);
  res.json({success:false, message:"Error"})
}
}

//user order for frontend
const userOrders = async (req,res) =>{
  try{
const orders = await orderModel.find({userId:req.userId}).sort({date: -1});
res.json({success:true, data:orders})
  }catch (error){
  console.log("PLACE ORDER ERROR:", error);
  res.json({success:false, message:error.message})
}
 }

 // Listing orders for admin panel
 const listOrders = async (req,res) => {
  try{
    const orders = await orderModel.find({}).sort({date: -1});
    res.json({success:true,data:orders})
  }catch (error){
    console.log(error);
    res.json({success:false,message:"Error"})
  }
}

// api for updating  order status
const updateStatus = async (req,res) =>{
try{
if (!req.body?.orderId || !req.body?.status) {
  return res.json({success:false,message:"Order ID and status are required"})
}
await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status})
res.json({success:true,message:"Status Updated"})
} catch (error){
  console.log(error);
  res.json({success:false,message:"Error"})

}
}

export {placeOrder, verifyOrder, userOrders,listOrders,updateStatus}
