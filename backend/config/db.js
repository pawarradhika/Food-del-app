<<<<<<< HEAD
import dns from 'node:dns';
=======
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI is not set in environment variables');
  }

<<<<<<< HEAD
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
=======
  await mongoose.connect(uri).then(() => console.log('Connected to MongoDB'));
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
};