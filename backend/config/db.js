import dns from 'node:dns';
import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI is not set in environment variables');
  }

  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
  } catch (error) {
    if (error.message?.includes('querySrv') || error.code === 'ECONNREFUSED') {
      dns.setDefaultResultOrder('ipv4first');
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      await mongoose.connect(uri);
      console.log('Connected to MongoDB');
      return;
    }
    throw error;
  }
};