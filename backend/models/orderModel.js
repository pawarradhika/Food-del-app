import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
userId:{type:String, required:true},
items:{type:Array, required:true},
amount:{type:Number, required:true},
address:{type:Object, required:true},
status:{type:String, default:"Food Processing"},
<<<<<<< HEAD
date:{type:Date, default:Date.now},
=======
date:{type:Date, default:Date.now()},
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
payment:{type:Boolean, default:false}
})

const orderModel = mongoose.models.order || mongoose.model("order", orderSchema);
export default orderModel;