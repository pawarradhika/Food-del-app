<<<<<<< HEAD
import 'dotenv/config';
=======
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import foodRouter from './routes/FoodRoute.js';
import userRouter from './routes/userRoute.js';
<<<<<<< HEAD
=======
import 'dotenv/config';
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';

//app config
const app = express();
<<<<<<< HEAD
const port = process.env.PORT || 4000
=======
const port = 4000
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3

//middlewares
app.use(express.json());
app.use(cors());

<<<<<<< HEAD
connectDB().catch((err) => {
    console.error("Database connection error:", err.message);
});
=======
connectDB();
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3

//api endpoint
app.use('/api/food', foodRouter);
app.use("/images",express.static('uploads'))
app.use('/api/user', userRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);

app.get('/', (req, res) => {
    res.send('API Working');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

