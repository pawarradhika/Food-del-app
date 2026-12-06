import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

//login user
const loginUser = async (req,res) => {
<<<<<<< HEAD
  const {email,password} = req.body || {};
  try{
    if (!email || !password) {
      return res.json({success:false,message:"Email and password are required"});
    }
=======
  const {email,password} = req.body;
  try{
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
    const user = await userModel.findOne({email});
    
    if(!user){
      return res.json({success:false,message:"User doesn't exist"})
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if( !isMatch){
      return res.json({success:false,message:"Invalid Credentials"})
    }

    const token = createToken(user._id);
    res.json({success:true,token})

  } catch(error){
    console.log(error);
    res.json({success:false,message:"Error"})
  }
}
const createToken = (id) => {
  return jwt.sign({id}, process.env.JWT_SECRET)
}

//register user
const registerUser = async (req,res) => {
<<<<<<< HEAD
const {name,password,email} = req.body || {};
try{
  if (!name || !email || !password) {
    return res.json({success:false,message:"All fields are required"});
  }
=======
const {name,password,email} = req.body;
try{
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
  // checking if user already exists
  const exists = await userModel.findOne({email});
  if(exists){
    return res.json({success:false,message:"User Already Exists"})
  }
  //validating email and password
  if(!validator.isEmail(email)){
    return res.json({success:false,message:"Invalid Email"})
  }
if (password.length < 8){
  return res.json({success:false,message:"Password must be at least 8 characters"})
}
  //hashing password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = new userModel({
    name: name,
    email: email,
    password: hashedPassword
  })

  const user = await newUser.save();
  const token = createToken(user._id);
  res.json({success:true,token})


} catch (error){
  console.log(error);
  res.json({success:false,message:"Error"})
}
}

export {loginUser, registerUser}