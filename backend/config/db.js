import mongoose from 'mongoose';

export const connectDB = async()=>{
  await mongoose.connect('mongodb+srv://radhikaap06:Uc9iDvyX@cluster0.pido1vq.mongodb.net/fullstack').then(()=>console.log('Connected to MongoDB'));
}